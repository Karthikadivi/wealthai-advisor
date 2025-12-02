
"use client";

import { useState } from "react";
import { RetirementPlanner } from "./retirement-planner";
import { EstatePlanningView } from "./estate-planning-view";
import { CustomPlanningView } from "./custom-planning-view";
import { Button } from "./ui/button";
import type { WealthWisdomForm } from "@/lib/types";

type Plan = 'retirement' | 'estate' | 'custom';

interface PlanningTabProps {
    formData: WealthWisdomForm;
}

export function PlanningTab({ formData }: PlanningTabProps) {
    const [activePlan, setActivePlan] = useState<Plan>('retirement');

    return (
        <div>
            <div className="flex gap-2 mb-4">
                <Button 
                    variant={activePlan === 'retirement' ? 'secondary' : 'outline'}
                    onClick={() => setActivePlan('retirement')}
                >
                    Retirement Planning
                </Button>
                <Button 
                    variant={activePlan === 'estate' ? 'secondary' : 'outline'}
                    onClick={() => setActivePlan('estate')}
                >
                    Estate Planning
                </Button>
                 <Button 
                    variant={activePlan === 'custom' ? 'secondary' : 'outline'}
                    onClick={() => setActivePlan('custom')}
                >
                    Custom Goal
                </Button>
            </div>

            {activePlan === 'retirement' && <RetirementPlanner age={formData.age} />}
            {activePlan === 'estate' && <EstatePlanningView formData={formData} />}
            {activePlan === 'custom' && <CustomPlanningView riskTolerance={formData.riskTolerance} />}
        </div>
    )
}
