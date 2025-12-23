import { ChangeDetectorRef, Component } from '@angular/core';
import { Apiservice } from '../apiservice';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-product',
  imports: [RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {

product:any[]=[];
constructor(private apiservice:Apiservice,private cdr:ChangeDetectorRef){}   //page load
ngOnInit(){
    this.apiservice.getProduct().subscribe((data:any)=>{
    this.product=data;
    this.cdr.detectChanges();
    });
}
}