import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';


@Component({
  selector: 'app-cat-card',
  imports: [],
  templateUrl: './cat-card.html',
  styleUrl: './cat-card.css'
})
export class CatCard {
  // Propiedades del componente
  catFact: {fact:string,length:number}={fact:"", length:0};


  // Metodos del componente
  constructor(private pepito:HttpClient){
    console.log("Hola se creo el componente carta")
    // Obtener datos
    this.obtenerDatos();

  }
  obtenerDatos(){
    this.pepito.get("https://catfact.ninja/fact").subscribe((data:any)=>{
      this.catFact = data;
      console.log(this.catFact);
    })
  }
  saludar(){
    console.log("Hola desde el componente")
  }
}
