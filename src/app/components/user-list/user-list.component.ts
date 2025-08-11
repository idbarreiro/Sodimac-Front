import { Component, OnInit } from '@angular/core';
import { BehaviorSubject, combineLatest, map, Observable, startWith } from 'rxjs';
import { User } from '../../models/user.model';
import { UserService } from '../../services/user.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-user-list',
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    InputTextModule
  ],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css'
})
export class UserListComponent implements OnInit {
  
  search: string = '';
  private searchTerm = new BehaviorSubject<string>('');
  users$!: Observable<User[]>;
  filteredUsers$!: Observable<User[]>;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.users$ = this.userService.getUsers();

    this.filteredUsers$ = combineLatest([
      this.users$,
      this.searchTerm.asObservable().pipe(startWith('')),
    ]).pipe(
      map(([users, term]) => 
        users.filter(user => 
          user.name.toLowerCase().includes(term.toLowerCase())
        )
      )
    );
  }

  onSearch(term: string){
    this.searchTerm.next(term);
  }

}
