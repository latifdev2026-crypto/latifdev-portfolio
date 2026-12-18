import {
  SiReact,
  SiJavascript,
  SiNodedotjs,
  SiExpress,
  SiCss,
  SiTailwindcss,
  SiHtml5,
  SiMysql,
  SiReactbootstrap,
  SiSass,
  SiGit,
  SiGithub,
  SiVisualparadigm,
  SiPostman,
  SiFrontendmentor,
} from "react-icons/si";

export const skillCategory = [
    {
        id:1,
        icon:SiNodedotjs,
        title:'Backend',
        color:'#65a30d',
        description:'Server-side technologies and database systems.',
        skills:[
            {
                name:'Express.js',
                level:90,
                icon:SiExpress,
                color:'#6366f1',
            },
            {
                name:'Node.js',
                level:85,
                icon:SiNodedotjs,
                color:'#65a30d',
            },
            {
                name:'MySql',
                level:80,
                icon:SiMysql,
                color:'#4788f1',
            },
        ]
    },
    {
        id:2,
        title:'Frontend',
        icon:SiFrontendmentor,
        description:'Building responsive and interactive user interface.',
        skills:[
            {
                name:'HTML5',
                level:95,
                icon:SiHtml5,
                color:'#6366f1',
            },
            {
                name:'JavaScript',
                level:90,
                icon:SiJavascript,
                color:'#65a30d',
            },
            {
                name:'React',
                level:90,
                icon:SiReact,
                color:'#65a30d',
            },
        ]
    },
];

export const tools=[
    {
        name:'Git',icon:SiGit,color:'#f05032'
    },
    {
        name:'Git & GitHub',icon:SiGithub,color:'#111827'
    },
    {
        name:'VS code',
        icon:SiVisualparadigm,color:'#0284c7'
    },
    {
        name:'PostMan',
        icon:SiPostman,color:'#f05032'
    }
]