import { APP_INITIALIZER, ApplicationConfig, importProvidersFrom, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { AuthService } from './services/auth-service';
import { provideToastr } from 'ngx-toastr';
import { NgxSpinnerModule } from 'ngx-spinner';
import { provideAnimations } from '@angular/platform-browser/animations';



export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideHttpClient(),
    provideAnimations(),
      provideToastr({
      positionClass: 'toast-top-right', // position
      timeOut: 5000,                  // auto close in 5s
      closeButton: true,              // show "x" button
      progressBar: true,              // show progress bar
      progressAnimation: 'increasing', // nice progress animation
      newestOnTop: true,              // new toasts appear on top
      preventDuplicates: true         // avoid duplicates
    }),
    importProvidersFrom(NgxSpinnerModule)
    
  ]
};
