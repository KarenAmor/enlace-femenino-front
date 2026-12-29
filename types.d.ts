export interface TPageParams {
  params: {
    id?: string;
    slug?: string;
  };
}

export type TestPageComponent = Promise<JSX.Element>;
