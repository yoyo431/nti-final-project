import { CanDeactivateFn } from '@angular/router';
import { ICanDeactivate } from '../models/canDeactivate.model';
export const canDeactivateGuard: CanDeactivateFn<ICanDeactivate> = (
  component,
  currentRoute,
  currentState,
  nextState,
) => {
  if(component.canDeactivate){
    return component.canDeactivate();
  }
  return true;
};
