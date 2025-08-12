import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddGallaryComponent } from './add-gallary.component';

describe('AddGallaryComponent', () => {
  let component: AddGallaryComponent;
  let fixture: ComponentFixture<AddGallaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddGallaryComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddGallaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
