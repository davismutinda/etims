import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClassficationListComponent } from './classfication-list.component';

describe('ClassficationListComponent', () => {
  let component: ClassficationListComponent;
  let fixture: ComponentFixture<ClassficationListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClassficationListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ClassficationListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
