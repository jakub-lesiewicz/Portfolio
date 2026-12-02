/* Edit this file to update projects and personal details.
   videoSource: "local" uses an MP4 path; "youtube" uses a YouTube video ID or embed URL.
   Set videoUrl to "" to show the visual placeholder until you add media. */
const PORTFOLIO = {
  profile: {
    email: "jakub.lesiewicz@outlook.com",
    linkedin: "https://www.linkedin.com/in/jakub-lesiewicz-46bb5422b/",
    github: "",
    cv: "assets/cv.pdf"
  },
  showreel: {
    id: "showreel", title: "Showreel 2026", category: "",
    description: "A curated selection of recent 3D animation, motion design and visual experiments. Enjoy!",
    role: "3D Artist / Motion Designer", tools: "Blender, ComfyUI, After Effects", year: "2026",
    /*videoSource: "local", videoUrl: "assets/videos/Showreel_2026.mp4",*/
    
    videoSource: "youtube", videoUrl: "https://www.youtube.com/watch?v=M_-sv4Y4Le0",
    /*poster: "assets/images/Showreel_min.jpg"*/
  },
  projects: [
    {id:"project-01",title:"L'Ombre d'Or",category:"Spec Perfume Commercial",description:"An artistic, editorial spec commercial created for a fictional luxury fragrance brand. Combines full 3D environment and product design in Blender with AI-driven motion workflows in ComfyUI.",role:"All Aspects",tools:"Blender · ComfyUI · After Effects",year:"2026",videoSource:"local",videoUrl:"assets/videos/Fragrance.mp4",poster:"assets/images/fragrance_min.jpg"},
    {id:"project-02",title:"Glo Infuse",category:"Commercial Previs & Final Animation",description:"Commercial 3D production for Glo Infuse, covering both previsualization and final product animation showcasing the device packaging and form factor.",role:"Previs & Final Animation",tools:"Blender · After Effects",year:"2025",videoSource:"local",videoUrl:"assets/videos/GLO_infuse.mp4",poster:"assets/images/animation-02.jpg"},
    {id:"project-03",title:"Poster Frame",category:"Assembly Motion Study",description:"A clean motion study illustrating the seamless assembly of a poster frame. Focused on smooth timing and kinetic precision.",role:"All Aspects",tools:"Blender · After Effects",year:"2026",videoSource:"local",videoUrl:"assets/videos/poster.mp4",poster:"assets/images/animation-03.jpg"},
    {id:"project-04",title:"Akai MPK",category:"3D Product Showcase",description:"A personal 3D product animation highlighting the tactile details, surface finishes, and silhouette of the Akai MPK controller. Responsible for all aspects including modeling, texturing, lighting, camera animation, and compositing.",role:"Modeling, Lookdev & Motion",tools:"Blender · After Effects",year:"2025",videoSource:"local",videoUrl:"assets/videos/AKAI.mp4",poster:"assets/images/akai_min.jpg"},
    {id:"project-04",title:"Lighthouse",category:"Photorealistic Environment Study",description:"A fully CGI atmospheric environment featuring a coastal lighthouse and a nearby cottage perched on a cliffside. Created from scratch in Blender with an emphasis on natural lighting, terrain detail, and mood.",role:"Full CGI",tools:"Blender · After Effects",year:"2025",videoSource:"local",videoUrl:"assets/videos/lighthouse.mp4",poster:"assets/images/animation-05.jpg"},
    {id:"project-04",title:"Marshall",category:"Spec Product Film",description:"A non-commercial 3D product showcase focusing on hard-surface modeling, realistic material shaders, and studio lighting. Built and animated from scratch in Blender with final post-production in After Effects.",role:"Modeling, Lookdev & Motion",tools:"Blender · After Effects",year:"2024",videoSource:"local",videoUrl:"assets/videos/marshall.mp4",poster:"assets/images/marshall_min.jpg"}
  ],
  visuals: [
    {title:"Volleyball Top",image:"assets/images/Proskos_top_00.jpg"},
    {title:"Coffee jars visualisation",image:"assets/images/Littles_render.png"},
    {title:"Liquor bottle visualisation",image:"assets/images/Soplica_render.png"},
    {title:"Livingroom archvis",image:"assets/images/FIn_JPG.jpg"},
    {title:"Small kitchen archvis",image:"assets/images/kuchnia kostrzi_fin.png"},
    {title:"Giftbox product shot",image:"assets/images/Kosz_02.jpg"}
  ],
  experience: [
    {role:"Your role / position",company:"Studio or company name",period:"2023 — Present"},
    {role:"Previous role / position",company:"Studio or company name",period:"2021 — 2023"}
  ],
  skills: ["Blender","After Effects","Premiere Pro","ComfyUI","Photoshop","Substance 3D"]
};
