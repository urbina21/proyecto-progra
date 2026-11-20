import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TituloacademicoComponent } from './tituloacademico.component';

describe('TituloacademicoComponent', () => {
  let component: TituloacademicoComponent;
  let fixture: ComponentFixture<TituloacademicoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TituloacademicoComponent]
    });
    fixture = TestBed.createComponent(TituloacademicoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
