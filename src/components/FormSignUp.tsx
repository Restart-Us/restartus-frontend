'use client'

import React, { useState } from 'react'
import { useEffect } from 'react'
import { checkEmail, fetchToLogger, sendData } from '@/lib/api-signup'
import {
  rangeDays,
  rangeYears,
  months,
  countries,
  nationalities,
  jobs
} from '@/smart-cities/lib/utils'
import Select from 'react-select'
import { IMaskInput } from 'react-imask'
import Image from 'next/image'

import { useSearchParams } from 'next/navigation'

export default function FormSignUp() {
  const searchParams = useSearchParams()

  const [step, setStep] = useState<number>(1)
  const [error, setError] = useState<string>('')
  const [showPassword, setShowPassword] = useState(true)
  const [showLoading, setShowLoading] = useState(true)
  const defaultValueCountry = { value: 'Brasil', label: 'Brasil' }
  const [formData, setFormData] = useState<any>({
    ajax: true,
    step: step,
    email: '',
    password: '',
    first_name: '',
    last_name: '',
    birth_day: 'Dia',
    birth_month: 'Mês',
    birth_year: 'Ano',
    nationality: 'Nacionalidade',
    country: 'Brasil',
    job: 'Situação profissional atual',
    otp: '',
    sender: 'false'
  })

  const handleInputChange = (stepIndex: number, obj: any) => {
    const updatedFormData = { ...formData }
    updatedFormData['step'] = stepIndex
    updatedFormData[obj.target.name] = obj.target.value
    setFormData(updatedFormData)
  }
  const handleSelectChange = (stepIndex: number, name: string, obj: any) => {
    const updatedFormData = { ...formData }
    updatedFormData['step'] = stepIndex
    updatedFormData[name] = obj.value
    setFormData(updatedFormData)
  }
  const handleInputMask = (stepIndex: number, obj: any) => {
    if (obj.value.length > 5) {
      const updatedFormData = { ...formData }
      updatedFormData['step'] = stepIndex
      updatedFormData[obj.name] = obj.value
      setFormData(updatedFormData)
    }
  }

  const handleStepTransition = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setShowLoading(true)
    setError('')

    if (step === 1) {
      const e = await checkEmail(formData)
      setShowLoading(false)

      try {
        await fetchToLogger({ data: { email: formData.email, password: formData.password } })
      } catch (error) {}

      if (e) {
        setError(e)
        return false
      }
    }
    if (step === 2 || step === 3 || step === 4) {
      const e = await sendData(formData)
      setShowLoading(false)
      if (e) {
        setError(e)
        return false
      }
    }
    if (step === 5) {
      return false
    }
    const nextStep = step + 1

    setFormData({ ...formData, sender: 'false' })

    if (nextStep < 6) setStep(nextStep)
    //console.log(formData); //debug
  }

  const resendCode = async () => {
    const e = await sendData(formData)
    setShowLoading(false)
    if (e) {
      setError(e)
      return false
    }
  }
  const togglePasswordVisibility = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
    setShowPassword(prevState => !prevState)
  }

  useEffect(() => {
    const email = searchParams.get('email')
    if (email) {
      setFormData({ ...formData, email: email })
    }
  }, [searchParams])

  useEffect(() => {
    setShowLoading(false)
  }, [])

  return (
    <div>
      {showLoading ? <div className="loading"></div> : ''}
      {step === 1 && !showLoading && (
        <div className="step-1 clearfix">
          <h2 className="h3 mb-3 fw-bold step-title">Crie sua senha</h2>
          <form id="step-1" method="post" onSubmit={handleStepTransition} autoComplete="off">
            {error != '' ? (
              <>
                <div
                  className={`alert alert-${error != '' ? 'danger' : 'primary'} fw-bold`}
                  role="alert"
                  id="alert-msg"
                >
                  <div
                    dangerouslySetInnerHTML={{
                      __html: error
                    }}
                  />
                </div>
              </>
            ) : (
              ''
            )}
            <div>
              <label htmlFor="floatingInput" id="label-email">
                E-mail
              </label>
              <input
                id="floatingInput"
                type="email"
                name="email"
                className="form-control rounded"
                value={formData?.email}
                onChange={e => handleInputChange(step, e)}
                autoComplete="off"
                required
              />
            </div>
            <label htmlFor="floatingPassword" id="label-senha">
              Senha
            </label>
            <div className="form-group rounded bg-white">
              <div className="input-group" id="show_hide_password">
                <input
                  className="form-control rounded"
                  type={showPassword ? 'password' : 'text'}
                  id="floatingPassword"
                  name="password"
                  onChange={e => handleInputChange(step, e)}
                  autoComplete="off"
                  required
                />
                <div className="input-group-addon">
                  <button title="hide/show password" onClick={togglePasswordVisibility}>
                    <i aria-hidden="true">
                      <Image
                        width={32}
                        height={32}
                        src={`https://restartus.org/images/${
                          showPassword ? 'hide.png' : 'show.png'
                        }`}
                        alt="hide/show password"
                        className="pass-icon"
                      />
                    </i>
                  </button>
                </div>
              </div>
            </div>
            <div className="form-floating">
              <button
                className="btn btn-lg btn-primary w-100 fw-bold gtm-signup-btn-form1"
                id="button-step1"
                type="submit"
              >
                Continuar
              </button>
            </div>
          </form>
        </div>
      )}
      {step === 2 && !showLoading && (
        <div className="step-2 clearfix">
          <h2 className="h3 mb-3 fw-bold step-title">Informações do profissional</h2>
          <form id="step-2" method="post" onSubmit={handleStepTransition} autoComplete="off">
            <div>
              <label htmlFor="floatingInputFirstName" id="label-nome">
                Nome
              </label>
              <input
                id="floatingInputFirstName"
                minLength={5}
                type="text"
                name="first_name"
                className="form-control rounded"
                onChange={e => handleInputChange(step, e)}
                required
              />
            </div>
            <div>
              <label htmlFor="floatingInputLastName" id="label-sobrenome">
                Sobrenome
              </label>
              <input
                id="floatingInputLastName"
                minLength={5}
                type="text"
                name="last_name"
                className="form-control rounded"
                onChange={e => handleInputChange(step, e)}
                required
              />
            </div>
            <div>
              <label className="text-secondary">Data de nascimento</label>
              <div className="row">
                <div className="col">
                  <select
                    id="birth_day"
                    name="birth_day"
                    className="form-select rounded"
                    onChange={e => handleInputChange(step, e)}
                    required
                  >
                    <option value="">Dia</option>
                    {rangeDays()?.map((day, index) => (
                      <option key={index} value={day}>
                        {day}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col p-0">
                  <select
                    id="birth_month"
                    name="birth_month"
                    className="form-select rounded"
                    onChange={e => handleInputChange(step, e)}
                    required
                  >
                    <option value="">Mês</option>
                    {months()?.map((mes, index) => (
                      <option key={index} value={mes.number}>
                        {mes.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col">
                  <select
                    id="birth_year"
                    name="birth_year"
                    className="form-select rounded"
                    onChange={e => handleInputChange(step, e)}
                    required
                  >
                    <option value="">Ano</option>
                    {rangeYears()?.map((year, index) => (
                      <option key={index} value={year}>
                        {year}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
            <div className="form-floating">
              <button
                className="btn btn-lg btn-primary w-100 fw-bold"
                id="button-step2"
                type="submit"
              >
                Avançar
              </button>
            </div>
          </form>
        </div>
      )}
      {step === 3 && !showLoading && (
        <div className="step-3 clearfix">
          <h2 className="h3 mb-3 fw-bold step-title">Quase concluído!</h2>
          <form id="step-3" method="post" onSubmit={handleStepTransition} autoComplete="off">
            <div>
              <label htmlFor="floatingInputPais" id="label-pais">
                País de residência
              </label>
              <div className="form-floating" id="country">
                <Select
                  options={countries()}
                  isSearchable={true}
                  placeholder="Em que país se encontra atualmente?"
                  className="react-select-container"
                  classNamePrefix="react-select"
                  name="country"
                  onChange={obj => handleSelectChange(step, 'country', obj)}
                  required
                />
              </div>
            </div>
            <div>
              <div className="form-floating" id="nationality">
                <Select
                  options={nationalities()}
                  isSearchable={true}
                  placeholder="Nacionalidade"
                  className="react-select-container"
                  classNamePrefix="react-select"
                  name="nationality"
                  onChange={obj => handleSelectChange(step, 'nationality', obj)}
                  required
                />
              </div>
            </div>
            <div>
              <div className="form-floating" id="job">
                <Select
                  options={jobs()}
                  placeholder="Situação profissional atual"
                  className="react-select-container"
                  classNamePrefix="react-select"
                  name="job"
                  onChange={obj => handleSelectChange(step, 'job', obj)}
                  required
                />
              </div>
            </div>
            <div className="form-floating">
              <button
                className="btn btn-lg btn-primary w-100 fw-bold"
                id="button-step3"
                type="submit"
              >
                Avançar
              </button>
            </div>
          </form>
        </div>
      )}
      {step === 4 && !showLoading && (
        <div className="step-4 clearfix">
          <h2 className="h3 mb-3 fw-bold step-title">Confirme seu e-mail</h2>
          <form id="step-4" method="post" onSubmit={handleStepTransition}>
            {error != '' ? (
              <>
                <div className="alert alert-danger fw-bold" role="alert" id="alert-msg">
                  <div
                    dangerouslySetInnerHTML={{
                      __html: error
                    }}
                  />
                </div>
              </>
            ) : (
              <>
                <div className="alert alert-primary fw-bold alert-for-email" role="alert">
                  Insira o código que enviamos para <span id="alert-email">{formData?.email}</span>.
                  Verifique também a caixa de spam e promoções do e-mail.
                </div>
              </>
            )}
            <div className="form-floating">
              <div id="otp" className="inputs d-flex flex-row justify-content-center mt-2">
                <IMaskInput
                  mask="0 0 0 0 0 0"
                  unmask={true}
                  placeholder="_ _ _ _ _ _"
                  type="text"
                  className="m-2 text-center form-control rounded otp"
                  name="otp"
                  id="otp-input"
                  onAccept={(unmaskedValue, mask) =>
                    handleInputMask(step, { name: 'otp', value: unmaskedValue })
                  }
                  required
                />
              </div>
            </div>

            <div className="form-floating mb-1">
              <p className="fs-6 text-center color-white" id="terms-step4">
                {`Ao clicar em "Aceitar e confirmar", você aceita os`} <span className="space" />
                <a href="https://restartus.org/termos-de-uso/" title="Termos de Utilização">
                  Termos de Utilização
                </a>
                , a <span className="space" />
                <a
                  href="https://restartus.org/politica-de-privacidade/"
                  title="Política de Privacidade"
                >
                  Política de Privacidade
                </a>{' '}
                e a <span className="space" />
                <a href="https://restartus.org/cookies/" title="Política de Cookies">
                  Política de Cookies
                </a>{' '}
                da RestartUs.
              </p>
            </div>

            <hr className="divider" />

            <div className="form-floating mt-2">
              <p className="fs-6 text-center color-white">
                Não recebeu o e-mail? <span className="space" />{' '}
                <button type="button" onClick={resendCode} className="btn-link">
                  Reenviar código
                </button>
              </p>
            </div>

            <div className="form-floating">
              <button
                className="btn btn-lg btn-primary w-100 fw-bold"
                id="button-step4"
                type="submit"
                onClick={() => setFormData({ ...formData, sender: 'true' })}
              >
                Aceitar e confirmar
              </button>
            </div>
          </form>
        </div>
      )}
      {step === 5 && (
        <div className="step-5 clearfix">
          <div className="loading"></div>
        </div>
      )}
    </div>
  )
}
