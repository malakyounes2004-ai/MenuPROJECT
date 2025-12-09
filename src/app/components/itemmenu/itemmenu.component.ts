import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MenuService } from '../../services/menu.service';

@Component({
  selector: 'app-itemmenu',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './itemmenu.component.html',
  styleUrls: ['./itemmenu.component.css']
})
export class ItemMenuComponent {
  menuItem = {
    name: '',
    price: 0,
    description: ''
  };

  selectedFile: File | null = null;

  constructor(private menuService: MenuService) {}

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  addItem() {
    if (!this.selectedFile) {
      alert("Please select an image");
      return;
    }

    const formData = new FormData();
    formData.append('name', this.menuItem.name);
    formData.append('price', this.menuItem.price.toString());
    formData.append('description', this.menuItem.description);
    formData.append('image', this.selectedFile);

   this.menuService.addMenuItem(formData).subscribe({
      next: (res) => alert(res.message),
      error: (err) => {
        console.error('Error details:', err);
        const errorMessage = err.error?.message || err.message || 'An error occurred while adding the menu item';
        alert('Error: ' + errorMessage);
      }
    });
  }
}

