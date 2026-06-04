import { Component, Input, OnInit } from '@angular/core';
import { Ienumproduct, IProduct } from '../../model/product';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent implements OnInit {
  @Input() Product !: IProduct
  ProductEnum = Ienumproduct
  constructor(private productservice : ProductService) { }

  ngOnInit(): void {
  }
  onpstatuschange(pId : string, productstatus : Ienumproduct){
    this.productservice.statuschange(pId,productstatus)

  }

}
