import { Layers, MessageCircle, RefreshCw } from "lucide-react";
import type { StoryBlock, WorkflowStep } from "@/interfaces/About-Interface";

export const STORY_BLOCKS: StoryBlock[] = [
  [
    {
      text: "Todo empezó en la universidad, con la curiosidad de ver cómo colores, animaciones y experiencias digitales pueden ",
    },
    { text: "conectar con la gente de verdad.", highlight: true },
    { text: " Desde entonces trabajo con esa misma vocación: " },
    { text: "construir cosas que se sientan vivas.", highlight: true },
  ],
  [
    { text: "No construyo herramientas,"},
    { text: " desarrollo soluciones adecuadas", highlight: true },
    {
      text: " a experiencias digitales que se sientan",
    },
    {
      text: " naturales e intuitivas", highlight: true
    },
    {
      text: " para quien lo usa.",
    },
  ],
  [
    { text: "Mi valor está en el " },
    { text: "cruce entre lo técnico y lo humano.", highlight: true },
    { text: " Me importa que " },
    { text: "cada interacción sea clara,", highlight: true },
    { text: " que cada flujo tenga sentido, que" },
    { text: " el sistema hable el idioma de las personas", highlight: true },
    { text: " y no al revés." },
  ],
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    title: "Escuchar",
    description: "Entender tus necesidades, el contexto y el problema real.",
    icon: MessageCircle,
  },
  {
    title: "Diseñar",
    description: "Dar forma a una solución pensada para quien la va a usar.",
    icon: Layers,
  },
  {
    title: "Iterar",
    description: "Construir, validar y ajustar contigo en un ciclo continuo.",
    icon: RefreshCw,
  },
];

export const CLOSING_INTRO =
  "Por eso el desarrollo de tu solución es un proceso constante de";
