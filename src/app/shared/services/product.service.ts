import { Injectable } from '@angular/core';
import { Ienumproduct, IProduct, Ires } from '../model/product';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  productArr = [
    {
      pName: 'Samsung 55" 4K Smart LED TV',
      Pdetail: 'Crystal clear 4K UHD display with smart features, HDR support, and built-in streaming apps.',
      pStatus: Ienumproduct.Inprogress,
      pId: 'TV101'
    },
    {
      pName: 'LG 43" Full HD LED TV',
      Pdetail: 'Full HD resolution with webOS smart platform, AI sound optimization, and slim design.',
      pStatus: Ienumproduct.Dispatch,
      pId: 'TV102'
    },
    {
      pName: 'Sony Bravia 65" 4K Google TV',
      Pdetail: 'Premium 4K display with Google TV, Dolby Vision, Dolby Atmos, and voice control support.',
      pStatus: Ienumproduct.Delivered,
      pId: 'TV103'
    },
    {
      pName: 'TCL 50" QLED Smart TV',
      Pdetail: 'QLED technology with vibrant colors, Android TV support, and built-in Chromecast.',
      pStatus: Ienumproduct.Inprogress,
      pId: 'TV104'
    },
    {
      pName: 'Xiaomi X Series 55" Smart TV',
      Pdetail: '4K UHD smart television with PatchWall, Dolby Audio, and bezel-less design.',
      pStatus: Ienumproduct.Dispatch,
      pId: 'TV105'
    }
  ];
  constructor() { }

  fetchproducts():Observable<IProduct[]>{
    return of(this.productArr)
  }

  statuschange(id: string, status : Ienumproduct){
   this.productArr.forEach(obj =>{
    if(obj.pId === id){
      obj.pStatus = status
    }
   })
  }

  CreateAddProducts(product : IProduct):Observable<Ires<IProduct>>{
    this.productArr.push(product)
    return of({
      msg : `The Product Is ${product.pName} Is Added Successfully !!`,
      data : product
    })
  }
}
