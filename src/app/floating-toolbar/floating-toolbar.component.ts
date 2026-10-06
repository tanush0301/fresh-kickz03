import { Component } from '@angular/core';

interface FloatingToolbarAction {
  icon: string;
  label: string;
}

@Component({
  selector: 'app-floating-toolbar',
  templateUrl: './floating-toolbar.component.html',
  styleUrls: ['./floating-toolbar.component.scss'],
})
export class FloatingToolbarComponent {
  expanded = false;

  readonly actions: FloatingToolbarAction[] = [
    { icon: 'content_copy', label: 'Dupliquer la sélection' },
    { icon: 'person_add', label: 'Ajouter un collaborateur' },
    { icon: 'schema', label: 'Gérer les liaisons' },
    { icon: 'flash_on', label: 'Déclencher une action rapide' },
    { icon: 'visibility', label: 'Aperçu du contenu' },
    { icon: 'info', label: 'Informations supplémentaires' },
  ];

  setExpanded(value: boolean): void {
    this.expanded = value;
  }
}
