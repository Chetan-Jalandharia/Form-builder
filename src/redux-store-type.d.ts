declare module 'redux-store-type' {
  import { FormBuilderState } from './redux/formBuilderSlice';

  export interface RootState {
    formBuilder: FormBuilderState;
  }
}
