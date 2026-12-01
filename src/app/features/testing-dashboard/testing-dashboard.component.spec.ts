import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TestingDashboardComponent } from './testing-dashboard.component';

describe('TestingDashboardComponent report dialog', () => {
  let fixture: ComponentFixture<TestingDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [TestingDashboardComponent] }).compileComponents();
    fixture = TestBed.createComponent(TestingDashboardComponent);
    fixture.componentInstance.showReport = true;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('keeps content clicks open and closes when clicking the backdrop', () => {
    const root: HTMLElement = fixture.nativeElement;
    root.querySelector<HTMLElement>('.modal-content')!.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.showReport).toBeTrue();
    root.querySelector<HTMLElement>('[role="dialog"]')!.click();
    fixture.detectChanges();
    expect(root.querySelector('[role="dialog"]')).toBeNull();
  });

  it('moves focus into the dialog and closes it with Escape', () => {
    const root: HTMLElement = fixture.nativeElement;
    const dialog = root.querySelector<HTMLElement>('[role="dialog"]')!;
    expect(dialog.contains(document.activeElement)).toBeTrue();
    document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
    expect(root.querySelector('[role="dialog"]')).toBeNull();
  });
});
