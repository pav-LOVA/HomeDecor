import {Component, OnInit} from '@angular/core';
import {environment} from "../../../../environments/environment";
import {FavoriteService} from "../../../shared/services/favorite.service";
import {DefaultResponseType} from "../../../../types/default-response.type";
import {FavoriteType} from "../../../../types/favorite.type";

@Component({
  selector: 'app-favorite',
  templateUrl: './favorite.component.html',
  styleUrls: ['./favorite.component.scss']
})
export class FavoriteComponent implements OnInit {

  serverStaticPath = environment.serverStaticPath;

  favorites: FavoriteType[] = [];

  constructor(private favoriteService: FavoriteService,) {
  }

  ngOnInit(): void {
    this.favoriteService.getFavorites()
      .subscribe((data: DefaultResponseType | FavoriteType[]) => {
        if ((data as DefaultResponseType).error !== undefined) {
          const error = (data as DefaultResponseType).message;
          throw new Error(error);
        }

        this.favorites = data as FavoriteType[];
      });
  }

  removeFromFavorites(id: string) {
    this.favoriteService.removeFavorite(id)
      .subscribe((data: DefaultResponseType) => {
        if (data.error) {
          //...
          throw new Error(data.message);
        }
        this.favorites = this.favorites.filter(item => item.id !== id);
      })
  }

  addToFavorites(id: string) {
    this.favoriteService.addFavorite(id)
      .subscribe((data: DefaultResponseType | FavoriteType) => {
        if ((data as DefaultResponseType).error !== undefined) {
          const error = (data as DefaultResponseType).message;
          throw new Error(error);
        }
        this.favorites.push(data as FavoriteType);
      })
  }

}
