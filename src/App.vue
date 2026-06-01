<template>
  <div>

    <nav>
      <router-link to="/">
        Nouveau Patient
      </router-link>

      |

      <router-link to="/patients">
        Liste Patients
      </router-link>
    </nav>

    <router-view />

  </div>
</template>