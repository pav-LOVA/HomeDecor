import {Component, Input, OnInit} from '@angular/core';
import {environment} from "../../../../environments/environment";
import {FavoriteService} from "../../../shared/services/favorite.service";
import {DefaultResponseType} from "../../../../types/default-response.type";
import {FavoriteType} from "../../../../types/favorite.type";
import {CartType} from "../../../../types/cart.type";
import {CartService} from "../../../shared/services/cart.service";
import {ProductType} from "../../../../types/product.type";

@Component({
  selector: 'app-favorite',
  templateUrl: './favorite.component.html',
  styleUrls: ['./favorite.component.scss']
})
export class FavoriteComponent implements OnInit {


  // @Input() countInCart: number | undefined = 0;
  @Input() favorite!: FavoriteType;
  // count: number = 1;

  cart: CartType | null = null;


  serverStaticPath = environment.serverStaticPath;

  favorites: FavoriteType[] = [];

  constructor(private favoriteService: FavoriteService,
              private cartService: CartService) {
  }

  ngOnInit(): void {
    this.favoriteService.getFavorites()
      .subscribe((data: DefaultResponseType | FavoriteType[]) => {
        if ((data as DefaultResponseType).error !== undefined) {
          const error = (data as DefaultResponseType).message;
          throw new Error(error);
        }

        this.favorites = (data as FavoriteType[]).map(favorite => ({ ...favorite, countInCart: null }));

        this.cartService.getCart()
          .subscribe((data: DefaultResponseType | CartType) => {
            if ((data as DefaultResponseType).error !== undefined) {
              throw new Error((data as DefaultResponseType).message);
            }
            this.cart = data as CartType;

            if (!this.cart) {
              return;
            }
            this.favorites.forEach(item => {
              const itemInCart = this.cart!.items.find(cartItem => cartItem.product.id === item.id);
              item.countInCart = itemInCart ? itemInCart.quantity : null;
            });
          })
      });
  }

  addToCart(favorite: FavoriteType) {
    this.cartService.updateCart(favorite.id, 1)
      .subscribe((data: DefaultResponseType | CartType) => {
        if ((data as DefaultResponseType).error !== undefined) {
          throw new Error((data as DefaultResponseType).message);
        }

        const index = this.favorites.findIndex(fav => fav.id === favorite.id);
        if (index !== -1) {
          this.favorites[index].countInCart = 1;
        }
        this.cart = data as CartType;
      })
  }

  updateCart(favorite: FavoriteType, count: number) {
    if (this.cart) {
      this.cartService.updateCart(favorite.id, count)
        .subscribe((data: DefaultResponseType | CartType) => {
          if ((data as DefaultResponseType).error !== undefined) {
            throw new Error((data as DefaultResponseType).message);
          }

          const index = this.favorites.findIndex(fav => fav.id === favorite.id);
          if (index !== -1) {
            this.favorites[index].countInCart = 1;
          }
          this.cart = data as CartType;
        })
    }
  }

  removeFromCart(favorite: FavoriteType) {
    this.cartService.updateCart(favorite.id, 0)
      .subscribe((data: DefaultResponseType | CartType) => {
        if ((data as DefaultResponseType).error !== undefined) {
          throw new Error((data as DefaultResponseType).message);
        }

        const index = this.favorites.findIndex(fav => fav.id === favorite.id);
        if (index !== -1) {
          this.favorites[index].countInCart = null;
        }
        this.cart = data as CartType;
      })
  }

  removeFromFavorites(id: string) {
    this.favoriteService.removeFavorite(id)
      .subscribe((data: DefaultResponseType) => {
        if (data.error) {
          throw new Error(data.message);
        }
        this.favorites = this.favorites.filter(item => item.id !== id);
      })
  }

  // addToFavorites(id: string) {
  //   this.favoriteService.addFavorite(id)
  //     .subscribe((data: DefaultResponseType | FavoriteType) => {
  //       if ((data as DefaultResponseType).error !== undefined) {
  //         const error = (data as DefaultResponseType).message;
  //         throw new Error(error);
  //       }
  //       this.favorites.push(data as FavoriteType);
  //     })
  // }

}
