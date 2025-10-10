import { inject, Injectable } from '@angular/core';
import { addDoc, collection, Firestore, getDocs, query, where } from '@angular/fire/firestore';
import { IClip } from '../models/clip.model';
import { Auth } from '@angular/fire/auth';

@Injectable({
  providedIn: 'root'
})
export class ClipService {
  private firestore = inject(Firestore);
  private clipsCollection = collection(this.firestore, 'clips');
  private auth = inject(Auth);

  constructor() { }

  async createClip(data: IClip) {
    return await addDoc(this.clipsCollection, data);
  }

  async getUserClips() {
    const q = query(this.clipsCollection, where('uid', '==', this.auth.currentUser?.uid));

    return await getDocs(q);
  }
}
