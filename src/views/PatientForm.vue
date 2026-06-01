<template>
  <div class="container">
    <h1>🏥 Enregistrement d'un Nouveau Patient</h1>

    <form @submit.prevent="savePatient">

      <input
        v-model="patient.nom"
        type="text"
        placeholder="Nom complet"
        required
      />

      <input
        v-model="patient.telephone"
        type="text"
        placeholder="Téléphone"
      />

      <input
        v-model="patient.adresse"
        type="text"
        placeholder="Adresse"
      />

      <input
        v-model="patient.profession"
        type="text"
        placeholder="Profession"
      />

      <input
        v-model="patient.groupeSanguin"
        type="text"
        placeholder="Groupe sanguin"
      />

      <input
        v-model="patient.allergies"
        type="text"
        placeholder="Allergies"
      />

      <textarea
        v-model="patient.antecedents"
        placeholder="Antécédents médicaux"
      ></textarea>

      <textarea
        v-model="patient.diagnostic"
        placeholder="Diagnostic"
      ></textarea>

      <h3>Type de prise en charge</h3>

      <select v-model="patient.hospitalise">
        <option :value="true">Hospitalisé</option>
        <option :value="false">Ambulatoire</option>
      </select>

      <!-- Hospitalisation -->
      <div v-if="patient.hospitalise">
        <h3>Informations d'hospitalisation</h3>

        <input
          v-model="patient.service"
          type="text"
          placeholder="Service"
        />

        <input
          v-model="patient.salle"
          type="text"
          placeholder="Salle"
        />

        <input
          v-model="patient.chambre"
          type="text"
          placeholder="Chambre"
        />

        <input
          v-model="patient.lit"
          type="text"
          placeholder="Lit"
        />
      </div>

      <!-- Ambulatoire -->
      <div v-else>
        <h3>Suivi Ambulatoire</h3>

        <input
          type="date"
          v-model="patient.rendezVousDate"
        />

        <input
          type="time"
          v-model="patient.rendezVousHeure"
        />
      </div>

      <button type="submit">
        Enregistrer le Patient
      </button>

    </form>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

const patient = reactive({
  id: "",
  nom: "",
  telephone: "",
  adresse: "",
  profession: "",
  groupeSanguin: "",
  allergies: "",
  antecedents: "",
  diagnostic: "",
  hospitalise: true,

  service: "",
  salle: "",
  chambre: "",
  lit: "",

  rendezVousDate: "",
  rendezVousHeure: ""
})

function savePatient() {

  patient.id = "PAT-" + Date.now()

  const patients = JSON.parse(
    localStorage.getItem("patients") || "[]"
  )

  patients.push({
    ...patient
  })

  localStorage.setItem(
    "patients",
    JSON.stringify(patients)
  )

  alert("Patient enregistré avec succès")

  Object.assign(patient, {
    id: "",
    nom: "",
    telephone: "",
    adresse: "",
    profession: "",
    groupeSanguin: "",
    allergies: "",
    antecedents: "",
    diagnostic: "",
    hospitalise: true,
    service: "",
    salle: "",
    chambre: "",
    lit: "",
    rendezVousDate: "",
    rendezVousHeure: ""
  })
}
</script>

<style scoped>
.container {
  max-width: 800px;
  margin: auto;
  padding: 20px;
}

h1 {
  text-align: center;
  margin-bottom: 20px;
}

input,
textarea,
select {
  width: 100%;
  padding: 10px;
  margin-top: 10px;
  margin-bottom: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
}

button {
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}
</style>