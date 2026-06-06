import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Invitados } from './invitados';

describe('Invitados', () => {
  let component: Invitados;
  let fixture: ComponentFixture<Invitados>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Invitados],
    }).compileComponents();

    fixture = TestBed.createComponent(Invitados);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
