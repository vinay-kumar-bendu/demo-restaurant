import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  onDemoSubmit(event: SubmitEvent): void {
    event.preventDefault();
    window.alert('Demo only: hook this to email, Formspree, or Google Forms.');
  }
}
