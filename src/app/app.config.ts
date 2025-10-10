import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideFirebaseApp, initializeApp } from "@angular/fire/app"
import { provideAuth, getAuth } from "@angular/fire/auth";
import { provideFirestore, getFirestore } from '@angular/fire/firestore';
import { routes } from './app.routes';
import { getStorage, provideStorage } from '@angular/fire/storage';


export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideFirebaseApp( () => initializeApp({
      apiKey: "AIzaSyCyv7_p8HzeTRIa9eR-78HCQDZfehDVQKk",
      authDomain: "clips-eb80a.firebaseapp.com",
      projectId: "clips-eb80a",
      storageBucket: "clips-eb80a.firebasestorage.app",
      messagingSenderId: "804881605489",
      appId: "1:804881605489:web:31433c5776c53677c94cd0"
      })
    ),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore()),
    provideStorage(() => getStorage())
  ]
};
