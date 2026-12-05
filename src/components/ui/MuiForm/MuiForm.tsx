/* eslint-disable @typescript-eslint/no-explicit-any */
import { FunctionComponent, ReactNode } from 'react'
import { FormProvider, UseFormReturn } from 'react-hook-form'

interface FormProps {
  children: ReactNode
  methods: UseFormReturn<any>
  onSubmit: (data: any) => void
}

const MuiForm: FunctionComponent<FormProps> = ({
  children,
  methods,
  onSubmit,
}) => {
  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)}>{children}</form>
    </FormProvider>
  )
}

export default MuiForm
