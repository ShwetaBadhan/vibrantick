// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  vite: {
    server: {
      allowedHosts: ["localhost"],
    },
  },

  runtimeConfig: {
    dbHost: process.env.DB_HOST,
    dbName: process.env.DB_NAME,
    dbUser: process.env.DB_USER,
    dbPassword: process.env.DB_PASSWORD,
  },

  // modules: ["@nuxtjs/tailwindcss"],
  app: {
    head: {
      title:
        "Vibrantick Infotech Solutions | Leading Innovation in Technology Solutions",
      link: [
        //  Favicon
        {
          rel: "shortcut icon",
          type: "image/x-icon",
          href: "/images/logo/favicon.png",
        },
        {
          rel: "stylesheet preload",
          href: "/css/plugins/fontawesome.css",
          as: "style",
        },
        {
          rel: "stylesheet preload",
          href: "/css/plugins/swiper.css",
          as: "style",
        },
        {
          rel: "stylesheet preload",
          href: "/css/plugins/metismenu.css",
          as: "style",
        },
        {
          rel: "stylesheet preload",
          href: "/css/plugins/magnifying-popup.css",
          as: "style",
        },
        {
          rel: "stylesheet preload",
          href: "/css/plugins/odometer.css",
          as: "style",
        },
        {
          rel: "stylesheet preload",
          href: "/css/vendor/bootstrap.min.css",
          as: "style",
        },
        {
          rel: "stylesheet preload",
          href: "/css/style.css",
          as: "style",
        },

        // for admin panel  css
        // Apple Touch Icon
        {
          rel: "apple-touch-icon",
          href: "/admin/img/apple-icon.png",
        },

        // Bootstrap CSS
        {
          rel: "stylesheet preload",
          href: "/admin/css/bootstrap.min.css",
          as: "style",
        },

        // Daterangepicker CSS
        {
          rel: "stylesheet preload",
          href: "/admin/plugins/daterangepicker/daterangepicker.css",
          as: "style",
        },

        // Datatable CSS
        {
          rel: "stylesheet preload",
          href: "/admin/plugins/datatables/css/dataTables.bootstrap5.min.css",
          as: "style",
        },

        // Flatpickr CSS
        {
          rel: "stylesheet preload",
          href: "/admin/plugins/flatpickr/flatpickr.min.css",
          as: "style",
        },

        // Tabler Icons
        {
          rel: "stylesheet preload",
          href: "/admin/plugins/tabler-icons/tabler-icons.min.css",
          as: "style",
        },

        // Select2 CSS
        {
          rel: "stylesheet preload",
          href: "/admin/plugins/select2/css/select2.min.css",
          as: "style",
        },

        // Simplebar CSS
        {
          rel: "stylesheet preload",
          href: "/admin/plugins/simplebar/simplebar.min.css",
          as: "style",
        },

        // Main Style
        {
          rel: "stylesheet preload",
          href: "/admin/css/style.css",
          as: "style",
        },
      ],

      script: [
        {
          src: "/js/plugins/jquery.js",
          tagPosition: "bodyClose",
        },

        {
          src: "/js/plugins/jquery-appear.js",
          tagPosition: "bodyClose",
          defer: true,
        },
        {
          src: "/js/plugins/odometer.js",
          tagPosition: "bodyClose",
          defer: true,
        },

        {
          src: "/js/plugins/gsap.js",
          tagPosition: "bodyClose",
          defer: true,
        },
        {
          src: "/js/plugins/split-text.js",
          tagPosition: "bodyClose",
          defer: true,
        },
        {
          src: "/js/plugins/scroll-trigger.js",
          tagPosition: "bodyClose",
          defer: true,
        },

        {
          src: "/js/plugins/smooth-scroll.js",
          tagPosition: "bodyClose",
          defer: true,
        },
        {
          src: "/js/plugins/metismenu.js",
          tagPosition: "bodyClose",
          defer: true,
        },
        {
          src: "/js/plugins/popup.js",
          tagPosition: "bodyClose",
          defer: true,
        },
        {
          src: "/js/plugins/swiper.js",
          tagPosition: "bodyClose",
          defer: true,
        },
        {
          src: "/js/plugins/contact.form.js",
          tagPosition: "bodyClose",
          defer: true,
        },

        {
          src: "/js/vendor/bootstrap.min.js",
          tagPosition: "bodyClose",
          defer: true,
        },

        {
          src: "/js/main.js",
          tagPosition: "bodyClose",
          defer: true,
        },

        {
          src: "https://www.google.com/recaptcha/api.js",
          defer: true,
          tagPosition: "bodyClose",
          async: true,
        },
        // JS for Admin 
        {
          src: "/admin/js/theme-script.js",
          defer: true,
          tagPosition: "bodyClose",
          async: true,
        },
        {
          src: "/admin/js/script.js",
          defer: true,
          tagPosition: "bodyClose",
          async: true,
        },
        {
          src: "/admin/plugins/flatpickr/flatpickr.min.js",
          defer: true,
          tagPosition: "bodyClose",
          async: true,
        },
        {
          src: "/admin/plugins/select2/js/select2.min.js",
          defer: true,
          tagPosition: "bodyClose",
          async: true,
        },
        {
          src: "/admin/plugins/simplebar/simplebar.min.js",
          defer: true,
          tagPosition: "bodyClose",
          async: true,
        },
        {
          src: "/admin/plugins/peity/jquery.peity.min.js",
          defer: true,
          tagPosition: "bodyClose",
          async: true,
        },
        {
          src: "/admin/plugins/peity/chart-data.js",
          defer: true,
          tagPosition: "bodyClose",
          async: true,
        },
        {
          src: "/admin/plugins/apexchart/apexcharts.min.js",
          defer: true,
          tagPosition: "bodyClose",
          async: true,
        },
        {
          src: "/admin/plugins/apexchart/chart-data.js",
          defer: true,
          tagPosition: "bodyClose",
          async: true,
        },
        {
          src: "/admin/js/moment.min.js",
          defer: true,
          tagPosition: "bodyClose",
          async: true,
        },
        {
          src: "/admin/plugins/daterangepicker/daterangepicker.js",
          defer: true,
          tagPosition: "bodyClose",
          async: true,
        },
        {
          src: "/admin/js/bootstrap.bundle.min.js",
          defer: true,
          tagPosition: "bodyClose",
          async: true,
        },
        {
          src: "/admin/js/jquery-3.7.1.min.js",
          defer: true,
          tagPosition: "bodyClose",
          async: true,
        },
      ],
    },
  },

  modules: ["@nuxt/ui"],
});
