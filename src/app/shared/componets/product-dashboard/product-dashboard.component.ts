
import { Component, OnInit } from '@angular/core';
import { IProduct } from '../../model/product';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss']
})
export class ProductDashboardComponent implements OnInit {
ProductArr: Array<IProduct> = []
  constructor(private prodyctservice : ProductService) { }

  ngOnInit(): void {
    this.prodyctservice.fetchproducts()
    .subscribe({
      next :data => {
        this.ProductArr = data
      },
      error : err => console.log(err)
      
    })
    
  }

}
