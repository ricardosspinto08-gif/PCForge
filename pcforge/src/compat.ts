import {Part,PartType} from './data';
export type Issue={level:'error'|'warning'|'ok';title:string;detail:string;fix?:string};
export function check(parts:Partial<Record<PartType,Part>>):Issue[]{
 const out:Issue[]=[]; const p=parts;
 const add=(level:Issue['level'],title:string,detail:string,fix?:string)=>out.push({level,title,detail,fix});
 if(p.CPU&&p.Motherboard&&p.CPU.socket!==p.Motherboard.socket)add('error','Socket incompatível',`${p.CPU.name} utiliza ${p.CPU.socket}, mas a motherboard ${p.Motherboard.name} utiliza ${p.Motherboard.socket}.`,'Escolhe uma motherboard com socket '+p.CPU.socket+'.');
 if(p.RAM&&p.Motherboard&&p.RAM.ramType!==p.Motherboard.ramType)add('error','Memória RAM incompatível',`A RAM é ${p.RAM.ramType}, mas a motherboard suporta ${p.Motherboard.ramType}.`,'Escolhe memória '+p.Motherboard.ramType+'.');
 if(p.CPU&&p.Motherboard&&p.CPU.socket===p.Motherboard.socket)add('ok','CPU e motherboard',`Socket ${p.CPU.socket} compatível. Nota: confirma a versão da BIOS junto do fabricante.`);
 if(p.RAM&&p.Motherboard&&p.RAM.ramType===p.Motherboard.ramType)add('ok','RAM e motherboard',`${p.RAM.ramType} compatível.`);
 if(p.Case&&p.Motherboard&&p.Motherboard.form&&!['ATX','Micro-ATX','Mini-ITX'].some(f=>p.Case!.description.includes(f))){add('warning','Formato da caixa por confirmar','Não existem dados estruturados suficientes sobre o formato suportado pela caixa.','Confirma a lista de formatos suportados pelo fabricante.');}
 if(p.Case&&p.Motherboard?.form==='ATX'&&p.Case.id==='case2')add('error','Motherboard demasiado grande','A motherboard ATX não cabe na caixa Pop Mini Air.','Escolhe uma caixa ATX ou uma motherboard Micro-ATX/Mini-ITX.');
 if(p.Case&&p.GPU&&p.Case.maxGpu&&p.GPU.length&&p.GPU.length>p.Case.maxGpu)add('error','Placa gráfica demasiado comprida',`A gráfica mede ${p.GPU.length} mm e a caixa suporta até ${p.Case.maxGpu} mm.`,'Escolhe uma caixa maior ou uma gráfica mais curta.');
 if(p.Case&&p.Cooler&&p.Case.maxCooler&&p.Cooler.maxCooler&&p.Cooler.maxCooler>p.Case.maxCooler)add('error','Cooler demasiado alto',`O cooler tem ${p.Cooler.maxCooler} mm e a caixa suporta ${p.Case.maxCooler} mm.`,'Escolhe um cooler mais baixo ou uma caixa maior.');
 if(p.PSU&&p.GPU){const estimated=(p.CPU?.tdp||100)+p.GPU.watts!+150; if(p.PSU.watts!<estimated)add('error','Fonte potencialmente insuficiente',`Consumo estimado aproximado: ${estimated} W; fonte selecionada: ${p.PSU.watts} W.`,'Escolhe uma fonte com mais potência e margem adequada.');else if(p.PSU.watts!<estimated*1.25)add('warning','Pouca margem na fonte',`A estimativa é ${estimated} W. A fonte tem ${p.PSU.watts} W, com pouca margem para picos.`,'Considera uma fonte com maior capacidade.');else add('ok','Potência da fonte',`A fonte de ${p.PSU.watts} W parece ter margem para a configuração estimada.`);}
 if(p.CPU&&p.Cooler&&p.Cooler.socket&&!p.Cooler.socket.includes(p.CPU.socket!))add('warning','Socket do cooler por confirmar',`Não foi possível confirmar suporte do cooler ao socket ${p.CPU.socket}.`,'Confirma o kit de montagem do fabricante.');
 if(p.Storage)add('ok','Armazenamento selecionado',`${p.Storage.interface} selecionado. Confirma que a motherboard tem a ligação disponível.`);
 if(!out.length)add('warning','Configuração incompleta','Adiciona componentes para iniciar a análise.');
 return out;
}