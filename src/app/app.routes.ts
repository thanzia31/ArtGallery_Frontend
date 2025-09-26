import { Routes } from '@angular/router';

export const routes: Routes = [

    {
        path :'',
        pathMatch : 'full',
        loadComponent : () => {
            return import("./components/home/home").then((m)=>m.Home);
        }
    },

    {
        path: 'login',
        loadComponent : () => {
            return import("./components/login/login").then( (m) => m.Login)
        }

    },
    {
        path : 'artisthome',
        loadComponent : () => {
            return import("./artist/artist-home/artist-home").then((m) =>m.ArtistHome)
        }
    },

    {
        path : "register",
        loadComponent : () => {
            return import("./components/register/register").then((m) => m.Register)
        }
    },

    {
        path : 'set-password/:token',
        loadComponent : () => {
            return import("./components/set-password/set-password").then((m) => m.SetPassword)
        }
    },

    {
        path : 'uploadArt',
        loadComponent : () => {
            return import("./artist/upload-art/upload-art").then((m) =>m.UploadArt);
        }
    },

    {
        path:'art-details/:type/:id',
        loadComponent : () =>
        {
            return import("./artist/art-details/art-details").then((m)=>m.ArtDetails)
        }
    },

    {
        path:'art-detail/:id',
        loadComponent : () => {
            return import("./artist/art-detail/art-detail").then((m)=>m.ArtDetail);
        }
    },

    {
        path:'my-arts',
        loadComponent : () => {
            return import("./artist/my-arts/my-arts").then((m)=>m.MyArts)
        }
    },
    {
        path:'profile',
        loadComponent : () => {
            return import("./artist/profile/profile").then((m)=>m.Profile)
        }
    },
    {
        path:'create-gallery',
        loadComponent : () => {
            return import("./artist/create-gallery/create-gallery").then((m) => m.CreateGallery)
        }
    },

    {
        path : 'create-gallery/:galId',
        loadComponent : () => {
            return import("./artist/create-gallery/create-gallery").then((m)=>m.CreateGallery);
        }

    },

    {
        path : 'my-gallery',
        loadComponent : () => {
            return import("./artist/my-gallery/my-gallery").then((m)=>m.MyGallery);
        }
    }
];
