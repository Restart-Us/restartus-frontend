"use client";

import React, { useState } from "react";
import { useEffect } from "react";
import { checkEmailInWordPress } from "@/lib/api-wp";

export default function FormSignUp() {

  const [step, setStep] = useState<number>(1);
  const [error, setError] = useState<string>('');
  const [formData, setFormData] = useState<any>(
    {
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
      otp: ''
    }
  );

  const handleStepChange = (stepIndex: number, obj: any) => {
    const updatedData = { ...formData };
    updatedData['step'] = step
    updatedData[obj.target.name] = obj.target.value
    setFormData(updatedData);
  };

  const handleStepTransition = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if(step === 1) {
      const e = await checkEmailInWordPress(formData);
      console.log(e);
      if(e) {
        setError(e);
        return false;
      } 
    }

    const nextStep = step + 1;
    if (nextStep < 5)
      setStep(nextStep);

    console.log(formData); //debug
  };

  const loadScript = ( file : string) => {
    const script = document.createElement('script')
    script.src = '/assets/js/' + file
    script.async = true
    document.body.append(script)
  };

  useEffect(() => {
    loadScript('signup.js');
  }, []);

  return (
    <div>
      {step === 1 && (
        <div className="step-1 clearfix">
          <h2 className="h3 mb-3 fw-bold step-title">Crie sua senha</h2>
          <form id="step-1" method="post" onSubmit={handleStepTransition} autoComplete="off">
            { 
              (error != '') ? (
                <>
                  <div className={`alert alert-${(error != '') ? 'danger' : 'primary'} fw-bold`} role="alert" id="alert-msg">
                        <div  dangerouslySetInnerHTML={{
                              __html: error,
                            }}
                        />
                  </div>
                </>
              ) : ''
            }            
            <div>
              <label htmlFor="floatingInput" id="label-email">E-mail</label>
              <input id="floatingInput" type="email" name="email" className="form-control rounded" onChange={(e) => handleStepChange(step, e)} autoComplete="off" required />
            </div>
            <label htmlFor="floatingPassword" id="label-senha">Senha</label>
            <div className="form-group rounded bg-white">	              
              <div className="input-group" id="show_hide_password">
                <input className="form-control rounded" type="text" id="floatingPassword" name="password" onChange={(e) => handleStepChange(step, e)} autoComplete="off" required />
                <div className="input-group-addon">
                  <a href=""><i aria-hidden="true"><img src="https://restartus.org/images/hide.png" className='pass-icon' /></i></a>
                </div>
              </div>
            </div>
            <div className="form-floating">
              <button className="btn btn-lg btn-primary w-100 fw-bold" id="button-step1" type="submit">Continuar</button>
            </div>
          </form>
        </div>
      )}
      {step === 2 && (
        <form id="step-2" method="post" onSubmit={handleStepTransition} autoComplete="off">
          <div>
            <label htmlFor="floatingInputFirstName" id="label-nome">Nome</label>
            <input id="floatingInputFirstName" type="text" name="first_name" className="form-control rounded" onChange={(e) => handleStepChange(step, e)} required />
          </div>
          <div>
            <label htmlFor="floatingInputLastName" id="label-sobrenome">Sobrenome</label>
            <input id="floatingInputLastName" type="text" name="last_name" className="form-control rounded" onChange={(e) => handleStepChange(step, e)} required />
          </div>
          <div>
            <label className="text-secondary">Data de nascimento</label>
            <select name="birth_day" className="form-control rounded" onChange={(e) => handleStepChange(step, e)} required>
              {/* Opções de dia */}
            </select>
            <select name="birth_month" className="form-control rounded" onChange={(e) => handleStepChange(step, e)} required>
              {/* Opções de mês */}
            </select>
            <select name="birth_year" className="form-control rounded" onChange={(e) => handleStepChange(step, e)} required>
              {/* Opções de ano */}
            </select>
          </div>
          <button type="submit">Próxima etapa</button>
        </form>
      )}
      {step === 3 && (
        <form id="step-3" method="post" onSubmit={handleStepTransition} autoComplete="off">
          <div>
            <label htmlFor="floatingInputPais" id="label-pais">País de Residência</label>
            <input id="floatingInputPais" type="text" name="country" className="form-control rounded" onChange={(e) => handleStepChange(step, e)} required />
          </div>
          <div>
            <label htmlFor="floatingInputNacionalidade" id="label-nacionalidade">Nacionalidade</label>
            <input id="floatingInputNacionalidade" type="text" name="nationality" className="form-control rounded" onChange={(e) => handleStepChange(step, e)} required />
          </div>
          <div>
            <label htmlFor="floatingInputSituacao" id="label-situacao">Situação profissional atual</label>
            <input id="floatingInputSituacao" type="text" name="job" className="form-control rounded" onChange={(e) => handleStepChange(step, e)} required />
          </div>
          <button type="submit">Enviar e-mail com código de verificação</button>
        </form>
      )}
      {step === 4 && (
        <form id="step-4" method="post" onSubmit={handleStepTransition}>
          <div>
            <label htmlFor="floatingInputCodigo" id="label-codigo">Código de verificação (OTP)</label>
            <input id="floatingInputCodigo" type="text" name="otp" className="form-control rounded" onChange={(e) => handleStepChange(step, e)} required />
          </div>
          <button type="submit">Finalizar cadastro</button>
        </form>
      )}
    </div>
  );
};
