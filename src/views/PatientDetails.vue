<template>

<div v-if="patient">

<h1>Dossier Patient</h1>

<p><b>Dossier :</b> {{ patient.id }}</p>

<p><b>Nom :</b> {{ patient.nom }}</p>

<p><b>Téléphone :</b> {{ patient.telephone }}</p>

<p><b>Adresse :</b> {{ patient.adresse }}</p>

<p><b>Profession :</b> {{ patient.profession }}</p>

<p><b>Groupe sanguin :</b>
{{ patient.groupeSanguin }}
</p>

<p><b>Allergies :</b>
{{ patient.allergies }}
</p>

<p><b>Antécédents :</b>
{{ patient.antecedents }}
</p>

<p><b>Diagnostic :</b>
{{ patient.diagnostic }}
</p>

<div v-if="patient.hospitalise">

<h2>Hospitalisation</h2>

<p>Service : {{ patient.service }}</p>

<p>Salle : {{ patient.salle }}</p>

<p>Chambre : {{ patient.chambre }}</p>

<p>Lit : {{ patient.lit }}</p>

</div>

<div v-else>

<h2>Suivi Ambulatoire</h2>

<p>Date :
{{ patient.rendezVousDate }}
</p>

<p>Heure :
{{ patient.rendezVousHeure }}
</p>

</div>

</div>

</template>

<script setup>

import { useRoute } from 'vue-router'

const route = useRoute()

const patients =
JSON.parse(localStorage.getItem("patients") || "[]")

const patient =
patients.find(
p => p.id === route.params.id
)

</script>