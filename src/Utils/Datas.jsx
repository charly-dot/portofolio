import { FaBootstrap, FaSymfony } from "react-icons/fa";
import { SiCodeigniter, SiJquery } from "react-icons/si";
import { DiMysql } from "react-icons/di";
import { RiTailwindCssFill } from "react-icons/ri";
import { FaJava } from "react-icons/fa6";
import { SiPhp } from "react-icons/si";
import { IoLogoLaravel } from "react-icons/io5";

export const Projets = [
  {
    id: 1,
    title: "Gestion des nombres population malgache",
    description:
      "Il s’agit d’une application qui gère le nombre de la population de Madagascar ainsi que leurs informations, telles que le nom, l’âge, etc., depuis la province jusqu’au fokontany.L’application permet également d’enregistrer les informations des dirigeants, de la province jusqu’au fokontany.",
    technos: [
      {
        icon: <RiTailwindCssFill />,
        nom: "Talwindcss",
      },

      {
        icon: <SiPhp />,
        nom: "PHP brut",
      },
      {
        icon: <DiMysql />,
        nom: "MySql",
      },
    ],
    image: "assets/images/projets/population.png",
    logo: null,
    link: null,
    gitHubLink: "https://github.com/charly-dot/peuple",
    details: (
      <>
        <p>
          Cette application web permet de gérer toutes les informations de
          chaque entité administrative à Madagascar. Elle affiche également les
          informations concernant les dirigeants ainsi que les données relatives
          à l’ensemble des habitants, y compris le nombre total de la
          population. L’application comprend une partie utilisateur, destinée à
          la simple consultation des informations générales à Madagascar, sans
          affichage des informations personnelles. Elle dispose aussi d’une
          partie administration, sécurisée par authentification, qui permet de
          gérer toutes les opérations de modification, insertion et suppression
          des données. Seul l’administrateur peut accéder aux informations
          personnelles de chaque habitant.
        </p>
      </>
    ),
  },
  {
    id: 2,
    title: "Location vehicule en ligne",
    description:
      "Il s’agit d’un site web de gestion des offres de location de véhicules en ligne, comprenant une partie administration et une partie utilisateur.",
    technos: [
      {
        icon: <RiTailwindCssFill />,
        nom: "talwindcss",
      },
      {
        icon: <FaSymfony />,
        nom: "symfony",
      },
      {
        icon: <DiMysql />,
        nom: "postgres",
      },
    ],
    image: "assets/images/projets/LOCATION_VEHICULE.png",
    logo: "",
    //  {
    //   dark: "assets/images/projets/hz-logo-dark.png",
    //   light: "assets/images/projets/hz-logo-light.png",
    // },

    gitHubLink: "https://github.com/charly-dot/location_de_voiture_madagascar",
    details: (
      <>
        <p>
          Développé pour Madagascar, ce site web de{" "}
          <strong>location de véhicules en ligne</strong> permet aux
          utilisateurs de louer différents véhicules grâce à des informations
          claires et détaillées. Il dispose d’une partie administration qui
          permet de gérer les commandes ainsi que toutes les opérations CRUD
          (création, modification, suppression). Le site comprend également une
          partie utilisateur, où les clients peuvent passer des commandes,
          envoyer des commentaires et consulter les informations des véhicules,
          aussi bien de manière générale que détaillée.
        </p>
      </>
    ),
  },
  {
    id: 3,
    title: "Gestion de facture ",
    description:
      "Ce application desktop de facture des marchandise et gere aussi les nombres des stocks.",
    technos: [
      {
        icon: <FaJava />,
        nom: "JavaSwing",
      },
      {
        icon: <DiMysql />,
        nom: "MySql",
      },
    ],
    image: "assets/images/projets/facturation.png",
    logo: "",
    gitHubLink: null,
    details: (
      <>
        <p>
          Développée pour une société, cette application desktop de{" "}
          <strong>gestion des factures</strong> permet de gérer la facturation
          de chaque achat effectué par les clients. Elle permet également de
          stocker et d’archiver les factures, de gérer le nombre total de
          produits restants avec leurs prix, et enfin d’imprimer les factures
          sur papier et une eutre facture dans le base de donne pour l'archive.
        </p>
      </>
    ),
  },
  {
    id: 4,
    title: "Madagas tour",
    description:
      "C’est une plateforme qui permet de consulter les informations concernant les sites touristiques et les activités de loisirs à Madagascar, ainsi que d’effectuer des réservations.",
    technos: [
      {
        icon: <FaBootstrap />,
        nom: "Bootstrap",
      },

      {
        icon: <IoLogoLaravel />,
        nom: "Laravel",
      },
      {
        icon: <DiMysql />,
        nom: "MySql",
      },
    ],
    image: "assets/images/projets/madagascar_tour.png",
    logo: null,
    link: "https://madagastours.com",
    gitHubLink: "http://github.com/charly-dot/madagastours",
    details: (
      <>
        <p>
          Cette plateforme informe sur tous les sites touristiques et merveilles
          qui existent à Madagascar. Elle permet également d’afficher les prix
          de visite ou de consultation pour les clients souhaitant effectuer des
          visites. La plateforme présente plusieurs activités de loisirs, telles
          que des balades en moto, la participation à des coutumes locales ou à
          des danses traditionnelles, avec des tarifs adaptés à chaque activité.
          Elle comprend une partie utilisateur, permettant de passer des
          commandes ou simplement de consulter les informations relatives aux
          offres touristiques. Elle dispose aussi d’une partie administration,
          qui gère l’ensemble des fonctionnalités, notamment les commandes,
          ainsi que les opérations d’insertion, de modification et de
          suppression des données.
        </p>
      </>
    ),
  },
  {
    id: 5,
    title: "Marcher chat et chien",
    description:
      "C’est une plateforme qui permet d’acheter des chiens ou des chats en ligne.",
    technos: [
      {
        icon: <RiTailwindCssFill />,
        nom: "Talwindcss",
      },
      {
        icon: <DiMysql />,
        nom: "React js",
      },
    ],
    image: "assets/images/projets/chat_chien.png",
    logo: null,
    link: "https://github.com/charly-dot/vendeur-de-chiens-chats",
    gitHubLink: "https://github.com/charly-dot/vendeur-de-chiens-chats",
    details: (
      <>
        <p>
          Ce platforme permet d’acheter des chiens ou des chats en ligne à
          Madagascar. Il permet également de consulter toutes les informations
          détaillées concernant chaque animal et de réaliser le paiement en
          ligne.
        </p>
      </>
    ),
  },
  {
    id: 6,
    title: "Batiment",
    description:
      "C’est un site vitrine présentant des réalisations dans le domaine de la construction de bâtiments.",
    technos: [
      {
        icon: <RiTailwindCssFill />,
        nom: "Talwindcss",
      },
      {
        icon: <FaSymfony />,
        nom: "Symfony",
      },
      {
        icon: <DiMysql />,
        nom: "React js",
      },
    ],
    image: "assets/images/projets/batiment.png",
    logo: null,
    link: "https://github.com/FabriceFaniryRANDT/Batiment-original",
    gitHubLink: "https://github.com/FabriceFaniryRANDT/Batiment-original",
    details: (
      <>
        <p>
          Ce site vitrine a pour objectif de présenter tous les bâtiments déjà
          construits par la société, ainsi que d’informer le public sur le rôle
          et les activités de l’entreprise.
        </p>
      </>
    ),
  },
];
