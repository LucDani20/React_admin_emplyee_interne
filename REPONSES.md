# Réponses aux questions — React-Admin

---

## Partie 1 — CRUD Employés

### Exercice 1 — Configuration

**1.1 : Que représente le dataProvider dans React-Admin ? Quel est son rôle ?**

Le dataProvider est un adaptateur qui fait le lien entre React-Admin et l'API. React-Admin ne connaît pas les URLs, le format des données ni les méthodes HTTP de l'API. Le dataProvider traduit les actions internes (`getList`, `getOne`, `create`, `update`, `delete`) en vraies requêtes HTTP adaptées au backend. Par exemple, `jsonServerProvider("http://localhost:3002")` transforme `getList("employees")` en `GET http://localhost:3002/employees?_sort=...&_start=...&_end=...`. Sans dataProvider, React-Admin ne peut pas communiquer avec une API.

**1.2 : Quelle requête HTTP est envoyée au chargement de la liste ?**

`GET http://localhost:3002/employees?_sort=id&_order=ASC&_start=0&_end=5`

Les paramètres : `_sort=id&_order=ASC` = tri par ID croissant, `_start=0&_end=5` = pagination (5 premiers employés).

---

### Exercice 2 — Liste des employés

**2.1 : Que fait la prop rowClick="edit" sur le Datagrid ?**

Quand l'utilisateur clique sur une ligne du tableau, React-Admin le redirige automatiquement vers la page de modification de cet employé. L'URL devient `/employees/{id}/edit`. (Dans notre projet on utilise `rowClick="show"` qui redirige vers la page de détail.)

**2.2 : Passez perPage à 2. Que se passe-t-il dans l'interface ?**

Le tableau n'affiche plus que 2 employés par page. La barre de pagination en bas change et montre « 1-2 sur 5 ». Des boutons Précédent / Suivant permettent de naviguer. L'API est appelée avec `_start=0&_end=2` puis `_start=2&_end=4`, etc.

---

### Exercice 3 — Création d'un employé

**3.1 : Que se passe-t-il si vous soumettez le formulaire sans remplir le prénom ?**

Le formulaire ne se soumet pas. Un message d'erreur rouge s'affiche sous le champ : « Le prénom est obligatoire ». La requête HTTP n'est jamais envoyée. C'est la validation côté client gérée par `validate={[required()]}`.

**3.2 : Essayez de saisir un salaire de 500 euros. Que se passe-t-il ?**

Le formulaire bloque la soumission et affiche sous le champ salaire : « Le salaire minimum est 1 500 € ». La règle `minValue(1500, ...)` s'applique. Aucune requête HTTP n'est envoyée.

---

### Exercice 4 — Modification d'un employé

**4.1 : Quelle méthode HTTP est utilisée lors de la sauvegarde d'une modification ?**

`PUT http://localhost:3002/employees/{id}`. La méthode PUT remplace l'intégralité de l'enregistrement. React-Admin envoie tous les champs de l'employé dans le corps (body) de la requête.

**4.2 : À quel moment useRecordContext() est-il disponible ? Que retourne-t-il si l'enregistrement n'est pas encore chargé ?**

`useRecordContext()` est disponible uniquement à l'intérieur d'un composant enfant d'un contexte d'enregistrement comme `<Edit>` ou `<Show>`. Si l'enregistrement n'est pas encore chargé, il retourne `undefined`. C'est pourquoi on vérifie `if (!record)` avant d'accéder à ses propriétés.

---

### Exercice 5 — Fiche détail

**5.1 : Quelle différence y a-t-il entre SimpleShowLayout et TabbedShowLayout ?**

`SimpleShowLayout` affiche tous les champs à la suite, de haut en bas. Idéal pour des fiches simples avec peu de champs. `TabbedShowLayout` organise les champs en onglets cliquables via des composants `<Tab>`, idéal quand il y a beaucoup de champs à regrouper par catégorie.

---

## Partie 2 — Stagiaires, Hooks & Composants Custom

### Exercice 6 — InternList

**6.1 : ReferenceField génère quel appel HTTP pour résoudre le manager ? Vérifiez dans l'onglet Network.**

`GET http://localhost:3002/employees/{managerId}`

Quand React-Admin affiche la liste des stagiaires, pour chaque ligne il fait une requête GET individuelle vers l'employé correspondant au `managerId`. Par exemple, si un stagiaire a `managerId: 1`, React-Admin appelle `GET http://localhost:3002/employees/1`.

**6.2 : Que se passe-t-il visuellement si managerId ne correspond à aucun employé ?**

La cellule du manager reste vide. React-Admin n'affiche aucune donnée puisque la requête GET retourne `null` ou une erreur 404. Le reste de la ligne continue de s'afficher normalement.

---

### Exercice 7 — InternCreate & InternEdit

**7.1 : Quelle méthode HTTP est émise lors de la soumission de InternCreate ? Vers quel endpoint ?**

`POST http://localhost:3002/interns`. La méthode POST crée une nouvelle ressource. Le corps de la requête contient toutes les données du formulaire au format JSON.

**7.2 : Quel hook utilisez-vous pour la validation conditionnelle de remuneration, et pourquoi ?**

`useWatch` (ou `useFormContext` de react-hook-form intégré à React-Admin). `useWatch` permet de surveiller la valeur courante du champ `isRemunerate` dans le formulaire. Grâce à cette valeur, on peut afficher ou masquer conditionnellement le champ `remuneration` et ajouter la validation `required` uniquement quand `isRemunerate` est coché. `useWatch` est idéal car il réagit en temps réel aux changements sans re-rendu complet du formulaire.

---

### Exercice 8 — InternShow & ManagerCard

**8.1 : Quelle est la différence entre useGetOne et ReferenceField ? Quand préférer l'un ou l'autre ?**

`ReferenceField` est un composant déclaratif qui affiche automatiquement une donnée liée. Il est simple d'utilisation et s'intègre dans une layout React-Admin. `useGetOne` est un hook qui donne un contrôle total sur l'appel API, permettant de gérer les états `isPending`, `error`, `data` et d'ajouter de la logique personnalisée. On préfère `ReferenceField` pour un affichage simple dans un Datagrid ou un Show. On utilise `useGetOne` quand on a besoin de logique avancée, comme dans `ManagerCard` où l'on doit gérer explicitement les états de chargement et d'erreur.

**8.2 : Que se passe-t-il si useGetOne reçoit id: undefined sans l'option enabled ? Comment ce paramètre résout-il le problème ?**

Si `useGetOne` reçoit `id: undefined` sans l'option `enabled`, React-Admin envoie une requête HTTP invalide du type `GET http://localhost:3002/employees/undefined`, ce qui retourne une erreur 404 ou une réponse vide. L'option `{ enabled: managerId != null }` résout le problème en désactivant la requête tant que l'ID n'est pas défini. La requête ne s'exécute que lorsque `managerId` est valide.

---

### Exercice 9 — Enrichissement EmployeeShow

**9.1 : Différence entre useGetList et ReferenceManyField ? Dans quel cas useGetList est-il indispensable ?**

`ReferenceManyField` est un composant déclaratif qui affiche une liste d'enregistrements liés par une clé étrangère. Il est simple et s'intègre dans une layout React-Admin, mais offre peu de contrôle. `useGetList` est un hook qui permet de charger des données de façon programmatique avec un contrôle total sur les paramètres (filtres, pagination, tri) et la gestion des états. `useGetList` est indispensable quand on veut :
- Afficher des données hors d'un contexte `<Show>` ou `<Edit>`
- Faire des requêtes optimisées (ex. `perPage: 1` pour seulement le total)
- Combiner des données de plusieurs sources ou ajouter de la logique métier

**9.2 : Comment optimiser la requête de DepartmentStats pour ne récupérer que le total sans charger tous les employés ?**

En utilisant `pagination: { page: 1, perPage: 1 }` dans les options de `useGetList`. Avec `perPage: 1`, React-Admin ne charge qu'un seul enregistrement, mais la propriété `total` retournée par le hook contient le nombre total d'éléments correspondant au filtre. Cela évite de charger des centaines d'enregistrements inutiles tout en obtenant le comptage exact.

---

### Exercice 10 — QuickStatusToggle (useUpdate)

**10.1 : Quelle méthode HTTP useUpdate utilise-t-il par défaut ? Comment forcer PATCH au lieu de PUT ?**

Par défaut, `useUpdate` utilise `PUT` (remplacement complet). Pour forcer `PATCH` (mise à jour partielle), il faut configurer le dataProvider pour qu'il utilise `patch` au lieu de `update`. Avec `ra-data-json-server`, on peut passer une option `{ mutationMode: 'pessimistic' }` mais le dataProvider jsonServer utilise toujours PUT. Pour utiliser PATCH, il faudrait créer un dataProvider personnalisé ou utiliser `ra-data-simple-rest` qui supporte PATCH.

**10.2 : Pourquoi previousData est-il nécessaire ? Que se passe-t-il si on l'omet ?**

`previousData` permet à React-Admin de connaître l'état précédent de l'enregistrement pour :
1. Calculer les différences (utile avec PATCH)
2. Mettre à jour le cache React-Admin après la mutation
3. Permettre l'optimistic update (mise à jour immédiate de l'UI avant la réponse serveur)

Si on omet `previousData`, React-Admin ne peut pas mettre à jour son cache correctement. La liste risque de ne pas refléter le changement après la mutation, forçant un rechargement complet. Avec jsonServer (qui utilise PUT), l'impact est moindre car l'enregistrement complet est renvoyé, mais le cache peut devenir incohérent.

---

### Exercice 11 — useCreate & Formulaire rapide

**11.1 : Quelle différence entre utiliser useCreate dans un composant custom et utiliser le composant <Create> de React-Admin ?**

`<Create>` est un composant de page complet qui gère automatiquement le routage, la redirection, les notifications, l'enregistrement dans le cache et l'interface utilisateur. `useCreate` est un hook bas niveau qui ne fait que déclencher l'appel API. L'utilisation de `useCreate` dans un composant custom (modale) permet de créer une entrée sans naviguer vers une page dédiée, en contrôlant totalement l'UI (modale, bouton inline, etc.) et les actions après création.

**11.2 : Comment gérez-vous le rechargement de la liste après une création réussie via useCreate ?**

En utilisant le hook `useRefresh()` de React-Admin. Après un appel réussi à `useCreate`, on appelle `refresh()` pour forcer le rechargement de la liste courante. On peut aussi utiliser `useNotify()` pour afficher une notification de succès ou d'erreur.

---

### Exercice 12 — Dashboard

**12.1 : Les 4 appels useGetList se font-ils en parallèle ou en séquence ? Justifiez.**

En parallèle. Puisque les 4 appels `useGetList` sont dans le même composant et ne dépendent pas les uns des autres, React-Admin (via React Query) les exécute simultanément dès que le composant est monté. Cela permet de charger les 4 indicateurs en un seul temps de chargement, optimisant les performances.

**12.2 : Pourquoi perPage: 1 est préférable à perPage: 100 ici ?**

Parce qu'on a uniquement besoin du total (propriété `total` retournée par `useGetList`), pas des enregistrements eux-mêmes. Avec `perPage: 1`, l'API ne retourne qu'un seul enregistrement par ressource au lieu de 100, réduisant la bande passante, le temps de réponse et la charge mémoire. Le total est exact dans les deux cas, mais `perPage: 1` est plus léger et plus rapide.
