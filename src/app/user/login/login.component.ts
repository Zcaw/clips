import { Component, inject, Inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Auth, signInWithEmailAndPassword } from '@angular/fire/auth';
import { AlertComponent } from '../../shared/alert/alert.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, AlertComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  showAlert = signal(false);
  alertColor = signal('blue');
  alertMsg = signal('Please wait we are logging you in');
  inSubmission = signal(false);

  auth = inject(Auth);

  credentials = {
    email: '',
    password: ''
  }

  async login() {
    this.showAlert.set(true);
    this.alertMsg.set('Please wait we are logging you in');
    this.alertColor.set('blue');
    this.inSubmission.set(true);

    try{
      await signInWithEmailAndPassword(this.auth, this.credentials.email, this.credentials.password);
    } catch( e ) {
      console.log(e);
      this.inSubmission.set(false);
      this.alertMsg.set('An unexpected error occurred! Please try again later');
      this.alertColor.set('red');
      return;
    }

    this.alertMsg.set('Success! you are now logged in');
    this.alertColor.set('green');
    this.inSubmission.set(true);
  }
}
