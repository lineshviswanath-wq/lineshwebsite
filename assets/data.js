/*
 * Site content. Edit this file to add, remove or reorder projects.
 * Images are the ones currently used on linesh.in (Google Sites).
 * To self-host, drop files in assets/img/ and point `img` at them.
 */
const G = "https://lh7-us.googleusercontent.com/sitesv-images-rt/";

window.SITE = {
  name: "Linesh Thirumangalath",
  logo: G + "APXyLQc395jv1SkD3d-SupPX6XquLm0SzeLRO5giXgor21saUJw01fNGF2fqo8AK-RmZc6G9py64r8JyM-g92uIUjK9g3yy1Tjk5kA-UYVagYKIUIXrVACbpjefabjpqd7tSWUUS7x6Yc2wLLis_bns8Vz_1LpYKfuXYSRN77LM1jOpFOaWBGsJL9xlbxoRaIjY=w400",
  roles: ["Product Strategy", "Fintech Strategy", "Go-to-Market", "Product Positioning", "Customer Experience", "Digital Growth", "AI for Product & Marketing"],
  passions: ["Bibliophile", "Cinephile"],
  industries: ["BFSI", "Retail", "Digital Learning", "Digital Media & Entertainment"],
  // TODO: complete the second half of the quote from the original site.
  quote: "Every project, a personal voyage. Infused with passion, it becomes magical. Gazing upon it, pride whispers…",
  email: "lineshviswanath@gmail.com",
  phone: "+91 98474 94637",
  phoneRaw: "+919847494637",
  aiMvp: "https://masterclass.linesh.in/",
  social: [
    { label: "LinkedIn", url: "https://linkedin.com/in/linesh-viswanathan-a6605621" },
    { label: "Facebook", url: "https://www.facebook.com/linesh.viswanath" },
    { label: "Instagram", url: "https://www.instagram.com/linesh_stories/" }
  ],

  categories: [
    {
      id: "mobile-apps",
      title: "Mobile Apps",
      icon: "📱",
      projects: [
        { title: "Mobile Banking", img: G + "APXyLQdduc63RBW-ob7xGUvCKoR3eprZGP72F9ZlohxfyYsCTCaRdICi9C4ddlgqGA0pXa9rwkBz_JKXDgEesuVq_Qb0UvZl92ha318n7ojVSZ-th6cncdk_HF8rKoKoVCbI5z67S2T2_L6rgYQ065PQ28_ILxfTGd6IWbIJIUJBKFwXVsxRb-_6Xux394pHUVKi_TuLzIiwkqcobY4o7YwnBcs3AoePKlgKQhk5ElohIRg=w1280" },
        { title: "Online Gold Loan", img: G + "APXyLQdZYUuu084p1aFdHNeYPpDGIafwNUb5jdLgISq5mMT1f3_nKK0ausGAtmAfrGG_eT6kZX0zsgMByJ5ubYFNZqOjFaSY5PxN8yLJTIv0--y7B7Znj4sRr_VsGf2vJqnh0JEEVswOM_oRVqALSR600MNH6prpI1XAZj9OBuDxwI6-zr654MefCL0ASg8a=w1280" },
        { title: "Door Step Gold Loan", img: G + "APXyLQdwCndRWulvNYuEpIaVnGxGsh3vdtSCCJKhcJMFUFu8Xz67libvaXMKF9re5bl7T1h6KrwUUE16zMBsqCPUq56tK9OM6Mp7Y5-5qOrvk2IhFsr-IALtjamaK62bHDmff34R05DRbGcgfD3nY1TytJJlqbcMt4tJpPmhXysKW_N04nMEUJkBwS8MphmWHlA=w1280" },
        { title: "Digital Wallet", img: G + "APXyLQeUA-S40NLcpj789Ys-PY7fpIiRCx76ZqgKVHu0YkuqOZ8FC0XXOG6oBw_anRDed6wcEQqyu7jNX2HhZqSRJSCbJVJEIAQJLUlTDjCOvi80GfqkDk4_vWAxsHd5-VcBaDC24uqyLncQCIOD5cAzkbU2qcNfjvP6FyOPPl1Oi6E_x_uMCd86W8QwLVFJKUo=w1280" },
        { title: "Hello Maranchery", img: G + "APXyLQdHh-TsGY6oX47KYSgkJDfFKtbL6-6mGRuuggRrdu_Crfw-su5aRzjbpQbUXJx9Dpx53irdTTGKtwhdu4i1HGGGl7oi_Aoo4qugesOiFI0S1opdTz6stYcDPe49n3Uls62x0GFIhB8duLmbHG-nPQ44rW_EiIbzSxgICRQxoClvzq0H8GSFzmE4sTvU0iU=w1280" },
        { title: "Unified Loan Collection", img: G + "APXyLQfmHLF2v36JYVh4klvcAcDUz0qZ3Sw3LVoAkkKAOAP0KStvut6CpIhFWyNs5sCtLIoQYiTBJY0eZ1p0Xvl-rRVh7NvOlOIZb79aT4OjhjFkomK7eiSDkJV5CJ4aXFIEasDb9MXzIxIOMXlouc4FcwNQtVf4sfyznUBhHKhICWdy-lUVw1f8ZeNzZraF=w1280" },
        { title: "Virtual Office", img: G + "APXyLQeTKEWm7qGjFz3gPwfM7dNWWCn4E5Wyf1nnINWT8ALi-dJA_JEtK50x5oGif2SuHkoIEn6nhHUAA7ew374j1a25HT8ebByGiMcArg_RvU43Rssm-Q4AJyJxhTe9KO9BQr2121GmoZebG2owwchG2Y9svpx22JCyzvnLgLFhr1pd1_zuQ0bbxjd6fK_o=w1280" },
        { title: "Poooi Ecom", img: G + "APXyLQczBBWKKW183Fy316dxnllnwapsMIU7T9SJfuXvvkf1YbpYR-s_MkFkRMwpOieBrExX-4up4S5DoameR7PDmlsFEG88CzEEyo19WLoItPLVS-6hInlFb3hIVBL-S6qnM35hDdrwbZJUXmopmRx-LV-SHiNASkxsCV-uClcru-p0FbWO8tW5EM_yzQmimvE=w1280" },
        { title: "Paperless Workflow", img: G + "APXyLQe22VH78--X3iCgw9PMNHNDk3tL88La6qIrTNwgGAjTZMmzWSP31EQGxpBNaCQVVUW3nMnrP1wpNo7dTs2c876r1K2aAyjyBf-K4gA8VmnL0KmjSxj-R769ZQ4ok-959vbloSpccwi5a0JRuK3BCgaC-av_NydWUOvAT_xT8jNZB_zZoF_gSmKHLDXl=w1280" },
        { title: "Net Promoter Score", img: G + "APXyLQfNFYxoGKtg6btDdsbLztFc4U1hS9uB_L2Dd9TZqmcMv0_Kk0klztWwWj-Dlxx-X8S3jMzW0bhsJYL1_O2pjP3toIEUTCk8WpQ3PBVTpoxXve7a_OAZtjTtyttG26qFuIq6WSMzT84jPw2k9SodgregUtutdVJLXBWHGXrquOS3kqEX6kNbN8Dtq2ylD9s=w1280" },
        { title: "Agency Banking", img: G + "APXyLQe9KwnJ5jJ6l0-zjWD5urjdZyz2h2CXfTO8ZcyUfvTmxpu6qEuFeB9y7oooMX5mAF0qz7TK2MIMS90evzasEZMSRbP57tsdVw4RiKzqofY2r31UBsJ108OhWHD_PSOwainANaFt_DgA3USGfbA77_QvreMSCZsRjPfMEZUhFJaMsuXKTURM-zzWQn6C=w1280" },
        { title: "Business Associate", img: G + "APXyLQd9j1RSFAYJUt0CmnRpzmsm4jEc5p3G-S0--mV9SmLu-pZksJK-iZTq9Gvl6CcHvP32yZ3LtPNddGAx3YBsazW8FMAV4g5V7eqRyDS8fn-GVUM0ztzjEyCm9u9QwoR3mQiN4OsInfWexkHhwFL_PG_05winu0Uyl4PXXKB0b4sFYzK66BlQQ05GfJ_oS90=w1280" },
        { title: "Online Apparel Store", img: G + "APXyLQfpXqmlxoxQnI0GkMv74cJLgR1pvuoqTyGwYEFMRpzGBP0z1PheAk4PgSVemoQ64EgQupm97qMB4t9R8H84iLu_paXAMO-iHr7-lDgQQwnW3giZ7JxvasFD522oqGy-o-dTA5VfyUOzpVWbExGPIO27IWhEfmOxf92nZHtE3oRybnn75r_GTxPjuvvKBK8hghPOrkMSnan9bOwmPHyF0FyopmZAxXCyLG_U0w7x4bA=w1280" }
      ]
    },
    {
      id: "wallet-payment",
      title: "Wallet & Payment",
      icon: "💳",
      projects: [
        { title: "BBPS", img: G + "APXyLQdFW6gukNezHTdbWZGfUI7dmqAXxEaOcYsKj5bI37JOFpzpFYkeNuX_5cwm1VcW73vVF4ZyTOpoQTXXx0y9-HSnQHuzUOjE9aTvxZBsWCAj0t5WfHFCWZk9c1MD3IK_3GlN3llUemItb67i0QHxtloYNlSCYb0V-RP0qY9LBbVERRrEJHT2Qeym2mCF9NpeIXjZP4s_nZCd8smtzzmA4VJRKsNrt5L2qN7mOXreAwI=w1280" },
        { title: "KL Remit Xchange", img: G + "APXyLQeUA-S40NLcpj789Ys-PY7fpIiRCx76ZqgKVHu0YkuqOZ8FC0XXOG6oBw_anRDed6wcEQqyu7jNX2HhZqSRJSCbJVJEIAQJLUlTDjCOvi80GfqkDk4_vWAxsHd5-VcBaDC24uqyLncQCIOD5cAzkbU2qcNfjvP6FyOPPl1Oi6E_x_uMCd86W8QwLVFJKUo=w1280" },
        { title: "Digital Wallet", img: G + "APXyLQf7aP4haCFenQvfpSGAM83Ri-60JbivSczebdT42vAvWieaS2ketOqcbFRM8Wy3ddWC8EkH7mHDD1kYixN9V5mWC8uwyCxcsuqdd9CRTADIdf2HCC1FeYFrAukEW9jgzKs25GGN5wHdpkJTkAZMTqDoJ-kQPMsvhA_u-EtBNa9HPTsO6ADJ0ITbehNaurFq5zuhCOg6IPmLWwGdeHTiac7AWjeUCMx7TWxc87FzeJY=w1280" },
        { title: "EZ Pay Wallet" }
      ]
    },
    {
      id: "ecommerce",
      title: "Ecommerce",
      icon: "🛍️",
      projects: [
        { title: "Poooi Ecom", img: G + "APXyLQczBBWKKW183Fy316dxnllnwapsMIU7T9SJfuXvvkf1YbpYR-s_MkFkRMwpOieBrExX-4up4S5DoameR7PDmlsFEG88CzEEyo19WLoItPLVS-6hInlFb3hIVBL-S6qnM35hDdrwbZJUXmopmRx-LV-SHiNASkxsCV-uClcru-p0FbWO8tW5EM_yzQmimvE=w1280" },
        { title: "Hello Maranchery", img: G + "APXyLQdHh-TsGY6oX47KYSgkJDfFKtbL6-6mGRuuggRrdu_Crfw-su5aRzjbpQbUXJx9Dpx53irdTTGKtwhdu4i1HGGGl7oi_Aoo4qugesOiFI0S1opdTz6stYcDPe49n3Uls62x0GFIhB8duLmbHG-nPQ44rW_EiIbzSxgICRQxoClvzq0H8GSFzmE4sTvU0iU=w1280" }
      ]
    },
    {
      id: "digital-learning",
      title: "Digital Learning",
      icon: "🎓",
      projects: [
        { title: "Madu – Digital Learning Platform", img: G + "APXyLQeT2HCIvBa9SOIzkPyjvG9wbYWgn5y9r7-vrEBC-nsjeegslLnh2pbD8xF-93D-amYzx_tCleeo_x0W9kOxFqDZd1mocrQ0bD72_gPy7nwJ6VjbPb0WandnOl10uThdueYJWX1l70QGWtNfPKCtrj-KHv8JOA4hU_M48vqs21MSDIM_1yzqE3KikfJ8PKNfbq64vEKV3rnZD5veHgQ1rIEGyv4rPYvazoQ2B2wAMeU=w1280" }
      ]
    },
    {
      id: "digital-show-automation",
      title: "Digital Show Automation",
      icon: "🎢",
      projects: [
        { title: "XD Max – 6D Theater", img: G + "APXyLQc9q18B-utQ_mXj1bY64qu359aaoHJQqpX6iy9ZTKmDy9zh_bRxg0Kl_BrLReVnkicJ_qmIz9LUsye2Kg7rjjH51z2WXikhJK6PD5sF8gWj92Oqd-gu2Eau2-lal7B5eRlaYbEvNf8fE8tPr2KlHRIC1UgPsa1Kl-s8NZw4k0wzrbB5awcV3pwLl5zv5D7dcPSTN3CNHVEuTgK0Sk7YJIrtviT7XGaLFfXw1mBM=w1280" },
        { title: "Cinemagic – 3D Theater", img: G + "APXyLQflZttwSZyzOESowGZGyl98bq0eOo56p92EPQJVSSz8RSgKJGFrKw1j7-JBxuVUNmpWENAebUt1nIbdiUFUO6uVdMtHnCZo0G-J2dI5yWUstDsltj4oyxgmghlADhlnWZZFQzrgJ9SoWXAVmKwM1lagGjZ9HMGJr9USc1NQr8Mb1SPjWAOxQL-dOxK0WiPk4AaAGCQAqC0GyZkxa0RmQoMRBuXIDlQERb6cLKXVD8s=w1280" },
        { title: "Balarama Cave", img: G + "APXyLQfFqJ3icDmgtk2WCDwtgBTEgVH-09IM1Vl7HB73NIAaGBbxgCG6hN3gqXLycopESLt4g43OXytIubwGlPxnfGHTS1e4MgIMNis_YhvRsKag_oy6h1r8xoLKx_QuEWim77Q-bENOu1uPzr35DzyQ1wnKD0PHF7C890KDB9qga-Ryspr3NKMN63y_43Fu2xv7XpHGj3gqlxTekZuwZIhTEDnp0sTJ3mRF-O_Rqw=w1280" },
        { title: "GoPro / Photo Corner", img: G + "APXyLQclZbJCJqYbdXrDNS55fMpwU8OAyZdwnZBMGSIFI__cgkgezajwKTOvYRUWTstx2GhbbTfYRMHo4_QX7vdplRYskzBD1Pf4oS5XJYDAxX0S17f4nnW7ON8Z5wqAQ3G2g12pYYVGKJi6ioLzBmW_c5TzXBuvmc9XobmDV_G0NJpW-yFjmOwADno7XpbZ0x7ZRGL-jZKfT6MPuQCg_aKPY7VvCk81Gislqser0xJyOWM=w1280" },
        { title: "Interactive Scrolling Display", img: G + "APXyLQe6T3HVbX2JM0ouXV2h-_GzCKYyLw5Qa2s8hjDz0Ld1KiDOHXFLVKPkmtWR1Wqkm6r7ob3Rh7ZSLFaDVwzXUx0IMEC4K-7uLnDy7837lIcSiL-aqjMDco0LbaKzBxt0neoeH_n6POJdXbGoOZ_CFU1-CF1J-XIj51a4zk7os_JVeBeo1mSkZ_QC_ihM9HfY_o7MpHUuHuA5ASZ8rngG706rwaOLoKosLy7APu7VZsM=w1280" }
      ]
    },
    {
      id: "media-production",
      title: "Media Production",
      icon: "🎬",
      projects: [
        { title: "3D Movie for Wonderla Amusement Park 6D Theater", role: "Creative Lead", img: G + "APXyLQffgXA3f9Xv5dcctaRv6LpqV1QUVUCYpXFMQPwVjfh2KNtygp9ubEQ_G_E7R8GLCSaLzcfyzr7OznMDI1UtnLG9_jDRZd756t3vBLiHPX7zKpWsYTbgL_9iYEp7dvpgGmcTdeE-zJIhsCsPeTm24HgUJudAFf0aNgjP1ac_gkKBwHMWS3ud5AklZQmE8Xw71jxKPJEL6QeFmyLFyCgBWFLZokjqV5jC3vI8TD6X6eQ=w1280" },
        { title: "3D Movie for Wonderla Cinemagic Theater", role: "Creative Lead", img: G + "APXyLQcxg6v5r_0pWAiNJYBkMdm2VK4qq6l4VN1cwrRogXd48cLZu2jGeVfiUTEv45jGCqlBaOj7wVQxEm9Ql5HGdGeAnKzWUoOum1JjA-Br7nLvmxdn9E6SRFDXcq2OKsniUNWGZMXGSvOY1A_pfLc4S3WNgBKQNcz8QVOTa47bVnxXPdnTgrAeTLuwxL9Y1nVg01tDmdq0VXOxvFVwnXg239HBpA8IcYDfa0Ony7Y5JfU=w1280" }
      ]
    },
    {
      id: "enterprise-applications",
      title: "Enterprise Applications",
      icon: "🏢",
      projects: [
        { title: "Enterprise Migration to Oracle ERP", img: G + "APXyLQe9-3sUTKAhNn5WpIcX3MVfppGvtAKRupEaVxMrQayhaabIVHIaaS-EhTsMY2uSHDKY44RLAqlm2Hu6AeN6Ef3g6Btq5Du6NQQSAGqknQHGoPZ9iXlcax6t_TA_Glj3faJt7ATI-fi1Ynt3Mn9nTXN0P5tZYWYLqXCfrgL2TiVE73sMxegYbaAA6UXWTImTMEjbeQ6c9K0maBVbs1YEEWqShJlTYaAyjD8MuRYqEC4=w1280" },
        { title: "Enterprise Migration from Oracle ERP to In-house ERP", img: G + "APXyLQf1GDNQih0Vaa3b902HRdY5GfmrS9otU1FzaMrlHS3xswyOQG1ATE7bn1kTT_AIXqQIeAXee2g52DJkqfTBG7WVqDEWNJ2qokcCuo69dPSGXNO7fj1lCuWavCo20sUOhXCb9H6URyB6Surwppyr3gNQkWFdqiJtj0W8DNmObCd9-ImX15RqASSNk33M91NbvcySXmTa8HWrvZYokPbewzYH2gfsyxLnKh1pcEVz=w1280" },
        { title: "Point of Sale", img: G + "APXyLQeoHlb0cYubRo3XPMKlF2k_tfobqMRXybEvHkY9zV5cBMp5YxP7O2AyqWfWMIVpJ0bWx8lTDArNkj3rubtKiuO6kVBRpC-wopp9GAFb4ZXurjnbrqOZ1Jj_POUIqOUM1IN_3wPaprnvjv1HGX95iw3TM3i3hfTBU1aFRtCkPis67eXyvO545TJFK2_Bay4IbvJf9gP4nfBl7xO5adehSk5ZVde8GwpRp7-3wX3Du8s=w1280" },
        { title: "Service Oriented Architecture Implementation", img: G + "APXyLQe-idAb66kI7If8WVaoP5BhWHHil44FkuUJ8qj8q5S_bGpMUVSD_kCR7rYvKnl4_usrY9VQCtlSHGtOdHj8TrscbY2vgoR-6VyY0XdvUdW65TsMwjgwk6fhuEEIXwHES8qDyZIjbsUazLc-BvEbcOnt6gkekeQslLAweCR9jCbblWGn_9_70loNeOLsQiIx7CtJd0d4mkQe6YWghKpxGapZLU4xEwEFcLd5i1Bx=w1280" },
        { title: "CRM", img: G + "APXyLQcek0Wv21piSkHJ2s3lzfKqqckfYhem9CeXUEGzDE42GZ5FYeVmTwhaa6X7FjTmDj0eI50AYQAPjFBRU7QolVn6v_tJY8r4w-AwuddmzJuM-wAoBO5bauZhFio-Qoydk5NWJRRvr5_kOVL2gN8NFGpmy_jJPsUN0OOePQE1R_DC8SHuDTBvkQpS41ICHz8Ru_CluQQOxobUBSxNLe0qzKgwFVHyGbs-fx-hthuLkwM=w1280" }
      ]
    },
    {
      id: "process-automation",
      title: "Process Automation",
      icon: "⚙️",
      projects: [
        { title: "Flap Barrier Based Access Control Systems for Amusement Park & Resort", img: G + "APXyLQdagn_xdOaf8SKF5ep19JEJRUMtLZBhDh94YBdgLTYVMIugt5MgFnRKExPpT75h75Mh2lcGA6y3x69SIE6qjfbY1Lc-o8aulAfT98A1-LscBpKXiIIzZtGWmr937ZMztenFWUJgRYN3EVgqR1q87xsS2r0HUE25w_6gxu5ahk_hTNTn7GYoTx3cmQkkenJ0Yzh1hyW_SSzSUotOiqaLLjSuHJGVeoSjSnqcfiwE=w1280" },
        { title: "RFID Based Locker System for Amusement Park", img: G + "APXyLQd1sl8pAr2mIvFc4aLyNQ8KSWZ7PyzLBQH3IznH4MNp1HIyQ9V3PxqzPVE1SCyu4vr7z4qomGyybDf9ALMu01mH0pFX-LRidYDDTVF9P26eVn-0gNw7q_sGEEUfz-4oeapFxLz1RiyzjPfvkKezj1nOSJdEWGoq5bBxjBn6ccX2vOHnLRr317oK6BcGdOP5fatRrvEuXBTZZH0B88G42a1ISqJFbAFTe8OVDPyWGwQ=w1280" }
      ]
    }
  ],

  gallery: [
    G + "APXyLQfMwgbGaFMlmgnKWiuAbc0d8sFE-4UJ2PyxrEN24ySWGYja61xvgGK0i2flisCLSU-Yo0vQ5hNOuntyIGi6IT9OR_43YM3-TftFYsqzqERrBsf1C6a8mRjFpHCDR666RiE1Drk3s7OlFd0TRyLxXa8Re1QCd3WVyej2XL1xY7pNlJ5UuMC-2LneVKggQTY4SJDAjoDOEdHKIp7CAtp9TAQNaJQW0LlgIO8BBZgjHMM=w1280",
    G + "APXyLQfL_uIh5Bcrd2OcWQTNYdNDz6jFGegpMdTgeZQxVq7PgMJp2ipCmzir8Ys2Xchhrw-Ax67fEM2JnRpqRpLhQZYa5nCOLA-blNtr6ib62klhZA5ATJBuOXSXr17cnbyf7DyYW7Uh9yceYpTZqo5S8obHmQehG99v8nE-cDfIEdD8JQMrwt0__L3lkCV5PXDXEhSLv-CR0qpUc96DQivGdNOd5tNJCkDIzIL9GqyLIjg=w1280",
    G + "APXyLQc7q8FXHHcZ0ZyEnkAWbcyRDL-jM48iT5jEzw8R8VblBBXVNLNaqE1UDitGMjS1CJlB1w5RAg52jo8El_0W-rMIodzusJ6vySlQDXxcTegUJKVitr9l1WfIy74KzhjZW33a4jhNm6SizatYfV0II9Weie2jn4LQS6jGRb-1RMTfMNEByc55vkgNlL5FCCe0YQvXXlFkby0DIeHxlYNmFiDuwksK6wAg-PZ7Rj10hrQ=w1280"
  ]
};
