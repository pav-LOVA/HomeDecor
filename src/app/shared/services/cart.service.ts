import {Injectable} from '@angular/core';
import {Observable, Subject, tap} from "rxjs";
import {environment} from "../../../environments/environment";
import {HttpClient} from "@angular/common/http";
import {CartType} from "../../../types/cart.type";
import {DefaultResponseType} from "../../../types/default-response.type";

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private count: number = 0;
  count$: Subject<number> = new Subject<number>();

  constructor(private http: HttpClient) {
  }

  setCount(count: number) {
    this.count = count;
    this.count$.next(this.count);
  }

  getCart(): Observable<DefaultResponseType | CartType> {
    return this.http.get<DefaultResponseType | CartType>(environment.api + 'cart', {withCredentials: true});
  }

  getCartCount(): Observable<DefaultResponseType | { count: number }> {
    return this.http.get<DefaultResponseType | {
      count: number
    }>(environment.api + 'cart/count', {withCredentials: true})
      .pipe(
        tap(data => {
          if (!data.hasOwnProperty('error')) {
            this.setCount((data as { count: number }).count);
          }
        })
      );
  }

  updateCart(productId: string, quantity: number): Observable<DefaultResponseType | CartType> {
    return this.http.post<DefaultResponseType | CartType>(environment.api + 'cart', {
      productId,
      quantity
    }, {withCredentials: true})
      .pipe(
        tap(data => {
          if (!data.hasOwnProperty('error')) {
            let count = 0;
            (data as CartType).items.forEach(item => {
              count += item.quantity;
            });
            this.setCount(count);
          }
        })
      );
  }
}
