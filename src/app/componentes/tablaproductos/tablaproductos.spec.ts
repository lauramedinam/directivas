import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Tablaproductos } from './tablaproductos';

describe('Tablaproductos', () => {
  let component: Tablaproductos;
  let fixture: ComponentFixture<Tablaproductos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tablaproductos],
    }).compileComponents();

    fixture = TestBed.createComponent(Tablaproductos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
