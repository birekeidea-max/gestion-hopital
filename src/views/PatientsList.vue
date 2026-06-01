<template>

<div class="container">

<h1>Liste des Patients</h1>

<input
v-model="search"
placeholder="Rechercher">

<table>

<thead>
<tr>
<th>N° Dossier</th>
<th>Nom</th>
<th>Téléphone</th>
<th>Diagnostic</th>
<th>Action</th>
</tr>
</thead>

<tbody>

<tr
v-for="patient in filteredPatients"
:key="patient.id">

<td>{{ patient.id }}</td>

<td>{{ patient.nom }}</td>

<td>{{ patient.telephone }}</td>

<td>{{ patient.diagnostic }}</td>

<td>
<button @click="voir(patient)">
Voir
</button>
</td>

</tr>

</tbody>

</table>

</div>

</template>

<script setup>

import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const search = ref("")

const patients = ref(
JSON.parse(localStorage.getItem("patients") || "[]")
)

const filteredPatients = computed(() => {

return patients.value.filter(p =>
p.nom.toLowerCase()
.includes(search.value.toLowerCase())
)

})

function voir(patient){

router.push(`/patient/${patient.id}`)

}

</script>