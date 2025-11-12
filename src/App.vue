<script setup>
import TheHeader from './components/TheHeader.vue';
import SectionHero from './components/SectionHero.vue';
import SectionAbout from './components/SectionAbout.vue';
import SectionServices from './components/SectionServices.vue';
import SectionExperience from './components/SectionExperience.vue';
import SectionProjects from './components/SectionProjects.vue';
import SectionSkills from './components/SectionSkills.vue';
import TheFooter from './components/TheFooter.vue';

</script>

<template>
  <TheHeader/>
  <main>
    <SectionHero/>
    <SectionAbout/>
    <SectionServices/>
    <SectionExperience/>
    <SectionProjects/>
    <SectionSkills/>
  </main>
  <TheFooter/>
</template>

<style scoped>
</style>
