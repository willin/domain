import {
  redirect,
  type ActionFunction,
  type LoaderFunction
} from '@remix-run/cloudflare';

export const loader: LoaderFunction = () => {
  return redirect('/');
};

export const action: ActionFunction = () => {
  return redirect('/');
};

export default function CatchAll() {
  return null;
}
