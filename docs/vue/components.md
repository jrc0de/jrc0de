# Les composants

## Introduction

Un composant est un morceau d'interface réutilisable, avec son propre template, sa propre logique et ses propres données. Plutôt que d'écrire une grande page d'un seul bloc, on la découpe en petits composants (un bouton, une carte, un formulaire) qu'on assemble ensuite. Une application Vue est donc un arbre de composants, dont la racine est `App.vue`.

## Créer un composant

Lorsqu'on utilise Vue avec des outils de build, on définit généralement chaque composant dans le dossier `src/components/` en utilisant l'extension `.vue`. Son nom s'écrit en _PascalCase_ et comporte au moins deux mots, pour éviter tout conflit avec les éléments HTML existants.

```vue
<!-- src/components/ButtonCounter.vue -->
<template>
   <button @click="count++">Cliqué {{ count }} fois</button>
</template>

<script setup>
import { ref } from "vue"
const count = ref(0)
</script>
```

## Utiliser un composant

Avec `<script setup>`, il suffit d'importer le composant pour pouvoir l'utiliser dans le template. Le nom de la variable importée devient le nom de la balise. Chaque balise crée une instance indépendante du composant : ses données ne sont pas partagées avec les autres instances.

```vue
<!-- src/App.vue -->
<template>
   <h1>Voici plusieurs compteurs</h1>
   <ButtonCounter />
   <ButtonCounter />
   <ButtonCounter />
</template>

<script setup>
import ButtonCounter from "./components/ButtonCounter.vue"
</script>
```

::: tip Astuce
Cliquer sur un bouton n'incrémente que son propre compteur : chaque instance possède son propre `count`.
:::
