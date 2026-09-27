import user_image from './user-image.jpeg';
import code_icon from './code-icon.png';
import code_icon_dark from './code-icon-dark.png';
import edu_icon from './edu-icon.png';
import edu_icon_dark from './edu-icon-dark.png';
import project_icon from './project-icon.png';
import project_icon_dark from './project-icon-dark.png';
import vscode from './vscode.png';
import firebase from './firebase.png';
import figma from './figma.png';
import git from './git.png';
import mongodb from './mongodb.png';
import right_arrow_white from './right-arrow-white.png';
import logo from './logo.png';
import logo_dark from './logo_dark.png';
import mail_icon from './mail_icon.png';
import mail_icon_dark from './mail_icon_dark.png';
import profile_img from './profile-img.jpeg';
import download_icon from './download-icon.png';
import hand_icon from './hand-icon.png';
import header_bg_color from './header-bg-color.png';
import moon_icon from './moon_icon.png';
import sun_icon from './sun_icon.png';
import arrow_icon from './arrow-icon.png';
import arrow_icon_dark from './arrow-icon-dark.png';
import menu_black from './menu-black.png';
import menu_white from './menu-white.png';
import close_black from './close-black.png';
import close_white from './close-white.png';
import web_icon from './web-icon.png';
import mobile_icon from './mobile-icon.png';
import ui_icon from './ui-icon.png';
import graphics_icon from './graphics-icon.png';
import right_arrow from './right-arrow.png';
import send_icon from './send-icon.png';
import right_arrow_bold from './right-arrow-bold.png';
import right_arrow_bold_dark from './right-arrow-bold-dark.png';
import n8n from './n8n-color.png'
import aws from './aws-color.png'
import claude from './claudecode-color.png'

export const assets : any = {
    user_image,
    code_icon,
    code_icon_dark,
    edu_icon,
    edu_icon_dark,
    project_icon,
    project_icon_dark,
    vscode,
    firebase,
    figma,
    git,
    mongodb,
    right_arrow_white,
    logo,
    logo_dark,
    mail_icon,
    mail_icon_dark,
    profile_img,
    download_icon,
    hand_icon,
    header_bg_color,
    moon_icon,
    sun_icon,
    arrow_icon,
    arrow_icon_dark,
    menu_black,
    menu_white,
    close_black,
    close_white,
    web_icon,
    mobile_icon,
    ui_icon,
    graphics_icon,
    right_arrow,
    send_icon,
    right_arrow_bold,
    right_arrow_bold_dark,
    n8n,
    aws,
    claude
};

export const workData : any = [
    {
        title: 'AI Blogging Platform',
        description: 'Full Stack Application',
        bgImage: '/work-1.png',
        link : "https://quickblog-ui.vercel.app/",
        fullstack : true
    },
    {
        title: 'Multi-HotelOwner Platform',
        description: 'Full Stack Application',
        bgImage: '/work-2.png',
        link : "https://quickstay-alpha-one.vercel.app/",
        fullstack : true

    },
    {
        title: 'Ecommerce Web Application',
        description: 'Full Stack Application',
        bgImage: '/work-3.png',
        link : "https://steveapp-ui.vercel.app/",
        fullstack : true

    },
    {
        title: 'LMS Web Application',
        description: 'Full Stack Application',
        bgImage: '/work-4.png',
        link : "https://lms-ui-sigma-sable.vercel.app/",
        fullstack : true

    },

    {
        title: 'Next.js Ecommerce Store',
        description: 'Full Stack Application',
        bgImage: '/work5.png',
        link : "https://quick-cart-mu-lake.vercel.app/",
        fullstack : true

    },
    {
        title: 'Chat application',
        description: 'Full Stack Application',
        bgImage: '/work6.png',
        link : "https://chat-with-trent.vercel.app/",
        fullstack : true

    },
    {
        title: 'Zane Systems',
        description: 'Contact email integration.',        
        bgImage: '/work7.png',
        link : "https://zanesystemsgs.com/",
        fullstack : false

    },
    {
        title: 'Neflix clone',
      description: 'Movie trailers and user auth',
        bgImage: '/work8.png',
        link : "https://netflix-kappa-tan.vercel.app/home",
        fullstack : false

    },
    {
        title: 'AI Website Builder',
        description: 'Full-stack app, AI integration',
        bgImage: '/work9.png',
        link : "https://site-builder-v.vercel.app/",
        fullstack : true

    },
    
]

export const serviceData : any  = [
    { icon: assets.web_icon, title: 'Frontend development', description: 'Frontend development is the process of building, programming...', link: '' },
    { icon: assets.mobile_icon, title: 'Mobile app', description: 'Mobile app development involves creating software for mobile devices...', link: '' },
    { icon: assets.graphics_icon, title: 'Backend development', description: 'Backend development is the process of building a server...', link: '' },
    { icon: assets.n8n, title: 'AI & Automation', description: 'Building intelligent workflows and integrating AI APIs to automate business processes and eliminate manual bottlenecks.', link: '' },
]

export const infoList : any = [
    { icon: assets.code_icon, iconDark: assets.code_icon_dark, title: 'Languages', description: 'HTML, CSS, Tailwind CSS, JavaScript, Typescript, React Js, Next.Js, Node.Js, Express.Js, Python, FastAPI, Django' },
    { icon: assets.edu_icon, iconDark: assets.edu_icon_dark, title: 'Education', description: 'B.Sc Computer Science, First Class Honors.' },
    { icon: assets.project_icon, iconDark: assets.project_icon_dark, title: 'Projects', description: 'Built 10+ web and mobile applications' }
];

export const toolsData : any = [
    assets.vscode, assets.firebase, assets.mongodb, assets.figma, assets.git, assets.n8n, assets.aws, assets.claude
];