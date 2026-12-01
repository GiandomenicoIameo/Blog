import type { UIStrings } from "../types";

export default {
  nav: {
    home: "Home",
    posts: "Articoli",
    tags: "Argomenti",
    about: "Info",
    archives: "Archivio",
    search: "Cerca",
  },
  post: {
    publishedAt: "Published at",
    updatedAt: "Updated",
    sharePostIntro: "Share this post:",
    sharePostOn: "Share this post on {{platform}}",
    sharePostViaEmail: "Share this post via email",
    tagLabel: "Argomenti",
    backToTop: "Back to top",
    goBack: "Indietro",
    editPage: "Edit page",
    previousPost: "Articolo precedente",
    nextPost: "Articolo successivo",
  },
  pagination: {
    prev: "Precedente",
    next: "Successivo",
    page: "Pagina",
  },
  home: {
    socialLinks: "Social Links",
    featured: "In evidenza",
    recentPosts: "Articoli recenti",
    allPosts: "Tutti gli articoli",
  },
  footer: {
    copyright: "Copyright",
    allRightsReserved: "All rights reserved.",
    distributedBy: "Distributed by",
    themeWagon: "ThemeWagon",
    themeWagonUrl: "https://themewagon.com",
  },
  pages: {
    tagTitle: "Argomento",
    tagDesc: "All the articles with the tag",

    tagsTitle: "Argomenti",
    tagsDesc: "All the tags used in posts.",

    postsTitle: "Articoli",
    postsDesc: "All the articles I've posted.",

    archivesTitle: "Archivio",
    archivesDesc: "All the articles I've archived.",

    searchTitle: "Cerca",
    searchDesc: "Search any article ...",
  },
  a11y: {
    skipToContent: "Skip to content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    toggleTheme: "Toggle theme",
    searchPlaceholder: "Search posts...",
    noResults: "No results found",
    goToPreviousPage: "Go to previous page",
    goToNextPage: "Go to next page",
  },
  notFound: {
    title: "404 Not Found",
    message: "Page Not Found",
    goHome: "Go back home",
  },
} satisfies UIStrings;
