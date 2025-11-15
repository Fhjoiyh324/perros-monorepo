import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RazasPopulares } from './razas-populares';

describe('RazasPopulares', () => {
  let component: RazasPopulares;
  let fixture: ComponentFixture<RazasPopulares>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RazasPopulares],
    }).compileComponents();

    fixture = TestBed.createComponent(RazasPopulares);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
