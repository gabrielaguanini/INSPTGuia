import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'inspt-guia';
   correoEjemplo = 'nombre.apellido@alu.inspt.utn.edu.ar';
    escudoUTN = 'escudo-utn.png';
    mailTic = 'direcciontic@inspt.utn.edu.ar'
    mailCtaInstFic = 'juan.aguirre@alu.inspt.utn.edu.ar'
    mailAdmCamp = 'admin.campus@inspt.utn.edu.ar'

    imgLibretaNotebook = 'LibretaNotebook.png';
    imgCambioPass = 'imgCambPsw.png'
    imgMoodleFot = 'MoodleFotocopiadora.png'

    loginOutlook = 'https://outlook.office.com/mail/'
    loginMoodle = 'https://inspt.cvg.utn.edu.ar/login/index.php?loginredirect=1'

    dominioCta = '@alu.inspt.utn.edu.ar'
}
