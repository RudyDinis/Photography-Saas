import { Component, computed, signal } from '@angular/core';
import { Header } from '../../components/header/header';

@Component({
  imports: [Header],
  selector: 'app-faq',
  styleUrl: './faq.scss',
  templateUrl: './faq.html',
})
export class Faq {
  protected readonly categories = ['Stockage', 'Données et RGPD', 'Facturation', 'Abonnement'];
  protected readonly activeCategory = signal('Stockage');
  protected readonly searchQuery = signal('');
  protected readonly openQuestion = signal('Combien de stockage ai-je vraiment ?');

  private readonly questions = [
    {
      category: 'Stockage',
      question: 'Combien de stockage ai-je vraiment ?',
      answer: 'Le plan Pro inclut 100 Go. Les galeries utilisent des versions compressées, vos originaux ne sont conservés que sur les plans payants.'
    },
    {
      category: 'Stockage',
      question: 'Mes données sont-elles hébergées en Europe ?',
      answer: 'Oui. Les données et les fichiers sont hébergés dans des infrastructures situées en Europe.'
    },
    {
      category: 'Facturation',
      question: 'La facturation électronique est-elle gérée ?',
      answer: 'Les devis et factures sont préparés selon les exigences applicables en France, avec export et suivi disponibles.'
    },
    {
      category: 'Abonnement',
      question: 'Que se passe-t-il si mon client perd son lien ?',
      answer: 'Vous pouvez renvoyer une invitation ou restaurer l’accès depuis la page de gestion de la galerie.'
    },
    {
      category: 'Abonnement',
      question: 'Puis-je annuler à tout moment ?',
      answer: 'Oui. Vous pouvez résilier votre abonnement en ligne à tout moment depuis les paramètres.'
    },
    {
      category: 'Données et RGPD',
      question: 'Puis-je supprimer les données de mes clients ?',
      answer: 'Oui. Les galeries, accès et données associées peuvent être supprimés depuis votre espace.'
    }
  ];

  protected readonly filteredQuestions = computed(() => {
    const category = this.activeCategory();
    const query = this.searchQuery().trim().toLowerCase();

    return this.questions.filter((item) => {
      const matchesCategory = item.category === category;
      const matchesQuery = !query
        || item.question.toLowerCase().includes(query)
        || item.answer.toLowerCase().includes(query);

      return matchesCategory && matchesQuery;
    });
  });

  protected selectCategory(category: string): void {
    this.activeCategory.set(category);
  }

  protected toggleQuestion(question: string): void {
    this.openQuestion.set(this.openQuestion() === question ? '' : question);
  }

  protected onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value);
  }
}
