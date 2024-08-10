import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SidebarService {
  private isExpanded = new BehaviorSubject<boolean>(false);
  isExpanded$ = this.isExpanded.asObservable();

  toggleExpand() {
    this.isExpanded.next(!this.isExpanded.value);
  }
}