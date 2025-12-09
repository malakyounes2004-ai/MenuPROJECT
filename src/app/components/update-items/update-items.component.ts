import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MenuService, MenuItem } from '../../services/menu.service';

@Component({
  selector: 'app-update-items',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './update-items.component.html',
  styleUrls: ['./update-items.component.css']
})
export class UpdateItemsComponent implements OnInit {
  items: MenuItem[] = [];
  editingItem: MenuItem | null = null;
  selectedFile: File | null = null;

  constructor(private menuService: MenuService) {}

  ngOnInit() {
    this.loadItems();
  }

  loadItems() {
    this.menuService.getMenuItems().subscribe({
      next: (data) => this.items = data,
      error: (err) => alert('Error loading items: ' + err.message)
    });
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  startEdit(item: MenuItem) {
    this.editingItem = { ...item };
  }

  cancelEdit() {
    this.editingItem = null;
    this.selectedFile = null;
  }

  saveEdit() {
    if (!this.editingItem) return;

    const formData = new FormData();
    formData.append('name', this.editingItem.name);
    formData.append('price', this.editingItem.price.toString());
    formData.append('description', this.editingItem.description);
    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    this.menuService.updateMenuItem(this.editingItem.id!, formData).subscribe({
      next: (res) => {
        alert('Item updated successfully');
        this.loadItems();
        this.cancelEdit();
      },
      error: (err) => alert('Error updating item: ' + err.message)
    });
  }

  deleteItem(id: number) {
    if (confirm('Are you sure you want to delete this item?')) {
      this.menuService.deleteMenuItem(id).subscribe({
        next: (res) => {
          alert('Item deleted successfully');
          this.loadItems();
        },
        error: (err) => alert('Error deleting item: ' + err.message)
      });
    }
  }
}
