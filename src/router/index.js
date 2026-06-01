import { createRouter, createWebHistory } from 'vue-router'

import PatientForm from '../views/PatientForm.vue'
import PatientsList from '../views/PatientsList.vue'
import PatientDetails from '../views/PatientDetails.vue'

const routes = [

{
path: '/',
component: PatientForm
},

{
path: '/patients',
component: PatientsList
},

{
path: '/patient/:id',
component: PatientDetails
}

]

export default createRouter({
history: createWebHistory(),
routes
})