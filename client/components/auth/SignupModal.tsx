"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useRegisterMutation } from "@/redux/features/auth/authApi";

const schema = Yup.object({
  name: Yup.string().min(2, "Too short").required("Required"),
  email: Yup.string().email("Invalid email").required("Required"),
  password: Yup.string().min(6, "Min 6 chars").required("Required"),
});

export default function SignupModal({
  onClose,
  onRegistered,
}: {
  onClose: () => void;
  onRegistered: (token: string) => void;
}) {
  const [register, { isLoading, error }] = useRegisterMutation();

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 p-6 border border-slate-200 dark:border-slate-800">
        <h2 className="text-xl font-bold mb-4">Create account</h2>
        <Formik
          initialValues={{ name: "", email: "", password: "" }}
          validationSchema={schema}
          onSubmit={async (values) => {
            const res = await register(values).unwrap();
            onRegistered(res?.activationToken || "");
          }}
        >
          <Form className="space-y-4">
            <div>
              <Field name="name" placeholder="Full name" className="w-full rounded-lg border px-3 py-2 dark:bg-slate-950" />
              <ErrorMessage name="name" component="p" className="text-xs text-red-500 mt-1" />
            </div>
            <div>
              <Field name="email" type="email" placeholder="Email" className="w-full rounded-lg border px-3 py-2 dark:bg-slate-950" />
              <ErrorMessage name="email" component="p" className="text-xs text-red-500 mt-1" />
            </div>
            <div>
              <Field name="password" type="password" placeholder="Password" className="w-full rounded-lg border px-3 py-2 dark:bg-slate-950" />
              <ErrorMessage name="password" component="p" className="text-xs text-red-500 mt-1" />
            </div>
            {error && <p className="text-xs text-red-500">Registration failed</p>}
            <button type="submit" disabled={isLoading} className="w-full rounded-lg bg-indigo-600 text-white py-2 font-medium">
              {isLoading ? "Creating..." : "Sign up"}
            </button>
          </Form>
        </Formik>
        <button type="button" onClick={onClose} className="mt-4 w-full text-xs text-slate-500">
          Close
        </button>
      </div>
    </div>
  );
}
