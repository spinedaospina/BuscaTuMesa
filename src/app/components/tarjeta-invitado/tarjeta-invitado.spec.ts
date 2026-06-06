import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TarjetaInvitado } from './tarjeta-invitado';

describe('TarjetaInvitado', () => {
  let component: TarjetaInvitado;
  let fixture: ComponentFixture<TarjetaInvitado>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarjetaInvitado],
    }).compileComponents();

    fixture = TestBed.createComponent(TarjetaInvitado);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
