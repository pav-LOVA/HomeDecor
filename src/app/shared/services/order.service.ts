import { Injectable } from '@angular/core';
import {Observable} from "rxjs";
import {DefaultResponseType} from "../../../types/default-response.type";
import {environment} from "../../../environments/environment";
import {HttpClient} from "@angular/common/http";
import {OrderType} from "../../../types/order.type";

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  constructor(private http: HttpClient) { }

  createOrder(params: OrderType):Observable<DefaultResponseType | OrderType> {
    return this.http.post<DefaultResponseType | OrderType> (environment.api+ 'orders', params, {withCredentials: true})
  }

  getOrders():Observable<DefaultResponseType | OrderType[]> {
    return this.http.get<DefaultResponseType | OrderType[]> (environment.api+ 'orders')
  }


}
