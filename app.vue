<template>
  <NuxtPage />
</template>

<script setup lang="ts">
// Every page names its own .com URL, so copies on other domains credit the .com.
const route = useRoute();
const SITE = "https://vishnujayadevan.com";
const url = () => `${SITE}${route.path.replace(/\/$/, "")}`;
const person = {
  "@type": "Person",
  "@id": `${SITE}/#me`,
  name: "Vishnu Jayadevan",
  url: SITE,
  jobTitle: "Chief Architect and Head of AI",
  worksFor: { "@type": "Organization", name: "Finmo" },
  address: { "@type": "PostalAddress", addressLocality: "Bangalore", addressCountry: "IN" },
  sameAs: ["https://github.com/thebluefowl", "https://www.linkedin.com/in/vishnujayadevan/", "https://x.com/thebluefowl"],
};
useHead({
  link: [{ rel: "canonical", href: url }],
  meta: [{ property: "og:url", content: url }],
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@graph": [person, { "@type": "WebSite", "@id": `${SITE}/#site`, url: SITE, name: "Vishnu Jayadevan", author: { "@id": `${SITE}/#me` } }],
      }),
    },
  ],
});
</script>
