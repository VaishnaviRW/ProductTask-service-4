import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Ienumproduct, IProduct } from '../../model/product';
import { ProductService } from '../../services/product.service';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {
@ViewChild('ProductForm') ProductForm !: NgForm
  constructor(private productservice : ProductService,
              private snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
  }

  newstudentsubmit(){
    if(this.ProductForm.valid){
      let new_product : IProduct = {
        ...this.ProductForm.value,pId: Date.now().toString(),
        pStatus : Ienumproduct.Inprogress
      }
      this.productservice.CreateAddProducts(new_product)
      .subscribe({
        next : res =>{
          this.ProductForm.reset()
          this.snackbar.opensnackbar(res.msg)
        },
        error : err =>{
          this.snackbar.opensnackbar(err.msg)
        }
      })
    }

  }

}
