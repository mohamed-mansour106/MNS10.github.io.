const Finance = {
    // 1. قاعدة البيانات (LocalStorage)
    db: JSON.parse(localStorage.getItem('os_finance_v3')) || { years: {} },
    //***************************** */
    // 2. التصنيفات والنسب (نفس صورتك في الإكسيل)
    categories: [
        { name: "Rent/Housing/Car", percent: 50 },
        { name: "Project/Gold", percent: 10 },
        { name: "Food & Drinks", percent: 10 },
        { name: "Dad & Mom & Son", percent: 10 },
        { name: "Emergency", percent: 10 },
        { name: "Miscellaneous", percent: 10 }
    ],

    init: function() {
        this.setupSelectors();
        FinanceBudget.init();
        this.render();
    },

    setupSelectors: function() {
        const yearSelect = document.getElementById('fin-year');
        const monthSelect = document.getElementById('fin-month');
        const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        
        // تعبئة السنين والشهور لو القائمة فاضية
        if(yearSelect.options.length === 0) {
            const now=new Date().getFullYear();
            const years=new Set([2025,2026,2027,now-1,now,now+1]);
            Object.keys(this.db.years).filter(y=>/^\d{4}$/.test(y)).forEach(y=>years.add(Number(y)));
            [...years].sort((a,b)=>a-b).forEach(y=>yearSelect.add(new Option(String(y),String(y))));
            months.forEach((m, i) => monthSelect.innerHTML += `<option value="${i}">${m}</option>`);
            monthSelect.value = new Date().getMonth();
            yearSelect.value = new Date().getFullYear();
        }

        // تعبئة تصنيفات الفورم والفلتر
        const expCat = document.getElementById('exp-category');
        const filterCat = document.getElementById('filter-category');
        
        const catOptions = this.categories.map(c => `<option value="${c.name}">${c.name}</option>`).join('');
        expCat.innerHTML = catOptions;
        filterCat.innerHTML = `<option value="All">All Categories</option>` + catOptions;
    },

    

    //****************************** */
    updateSalary: function(val) {
        const year = document.getElementById('fin-year').value;
        const month = document.getElementById('fin-month').value;

        if (!this.db.years[year]) this.db.years[year] = { months: {} };
        if (!this.db.years[year].months[month]) {
            this.db.years[year].months[month] = { transactions: [], salary: 0 };
        }

        this.db.years[year].months[month].salary = parseFloat(val) || 0;

        FinanceXP.addXP(25, "Set monthly salary");
        this.save();
        this.render();
    },

    addExpense: function() {
        const year = document.getElementById('fin-year').value;
        const month = document.getElementById('fin-month').value;
        const name = document.getElementById('exp-name').value;
        const amount = parseFloat(document.getElementById('exp-amount').value);
        const category = document.getElementById('exp-category').value;

        if (!name.trim()) return alert("Enter valid name");
        if (isNaN(amount) || amount <= 0) return alert("Invalid amount");

        // التأكد من وجود الهيكل المالي لهذه السنة وهذا الشهر
        if (!this.db.years[year]) this.db.years[year] = { months: {} };

        if (!this.db.years[year].months[month]) {
            this.db.years[year].months[month] = { 
                transactions: [],
                salary: 0
            };
        }
        
        this.db.years[year].months[month].transactions.push({ 
            id: Date.now(),
            name, 
            amount, 
            category, 
            date: new Date().toLocaleDateString('en-GB') 
        });
        
        document.getElementById('exp-name').value = '';
        document.getElementById('exp-amount').value = '';
        FinanceXP.addXP(10, "Added transaction");
        this.save();
        this.render();
    },

    deleteTransaction: function(id) {
        const year = document.getElementById('fin-year').value;
        const month = document.getElementById('fin-month').value;

        const txs = this.db.years[year].months[month].transactions;

        this.db.years[year].months[month].transactions = txs.filter(t => t.id !== id);

        this.save();
        this.render();
    },

        render: function() {
        const year = document.getElementById('fin-year').value;
        const month = document.getElementById('fin-month').value;
        
        // 1. التأكد من وجود البيانات وتحميل الراتب
        if (!this.db.years[year]) this.db.years[year] = { months: {} };
        if (!this.db.years[year].months[month]) {
            this.db.years[year].months[month] = { 
                transactions: [],
                salary: 0
            };
        }

        const data = this.db.years[year];
        const monthData = this.db.years[year].months[month];
        const weights=FinanceBudget.weights(monthData);
        FinanceBudget.paint(year,month,monthData,weights);

        document.getElementById('monthly-salary').value = monthData.salary || 0;
        

        // 2. حساب المصاريف لكل فئة للشهر الحالي (لجدول الإكسيل)
        const stats = {};
        this.categories.forEach(c => stats[c.name] = 0);
        monthData.transactions.forEach(t => {
            if(stats[t.category] !== undefined) stats[t.category] += t.amount;
        });

        // 3. بناء الجدول الرئيسي (Excel Grid)
        const tbody = document.getElementById('finance-grid-body');
        tbody.innerHTML = '';
        let monthTotalSpent = 0;

        let html = '';

        this.categories.forEach((cat,i) => {
            const percent=weights[i]/100;
            const budget=monthData.salary*(percent/100);
            const spent = stats[cat.name];
            const remain = budget - spent;
            monthTotalSpent += spent;

            html += `
                <tr>
                    <td style="padding: 10px; border: 1px solid #334155;">${cat.name}</td>
                    <td style="padding: 3px 7px; border: 1px solid #334155; text-align:center;"><button type="button" class="finance-weight-open" data-finance-weight="${i}" aria-label="Edit weight for ${cat.name}, currently ${percent}%" aria-haspopup="dialog" aria-controls="finance-weight-dialog">${percent}% <svg aria-hidden="true" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m4 20 4-.7L20 7l-3-3L4.7 16zM14 7l3 3"/></svg></button></td>
                    <td style="padding: 10px; border: 1px solid #334155;">${budget.toLocaleString()}</td>
                    <td style="padding: 10px; border: 1px solid #334155; font-weight:bold;">${spent.toLocaleString()}</td>
                    <td style="padding: 10px; border: 1px solid #334155; color: ${remain < 0 ? '#ef4444' : '#10b981'}; font-weight:bold;">${remain.toLocaleString()}</td>
                    <td style="padding: 10px; border: 1px solid #334155; text-align:center;">
                        <span style="padding: 2px 8px; border-radius: 4px; font-size: 10px; background: ${remain < 0 ? '#ef444422' : '#10b98122'}; color: ${remain < 0 ? '#ef4444' : '#10b981'};">
                            ${remain < 0 ? 'OVER' : 'OK'}
                        </span>
                    </td>
                </tr>
            `;
        });

        tbody.innerHTML = html;

        // 4. تحديث فوتر الجدول (Totals الشهرية)
        document.getElementById('total-budget').innerText = monthData.salary.toLocaleString();
        const monthRemain = monthData.salary - monthTotalSpent;
        document.getElementById('total-spent').innerText = monthTotalSpent.toLocaleString();
        document.getElementById('total-remaining').innerText = monthRemain.toLocaleString();
        document.getElementById('total-remaining').style.color = monthRemain < 0 ? '#ef4444' : '#10b981';

        // 5. حساب إجمالي السنة والرصيد البنكي (Yearly Logic)
        
        
        let yearlyTotalSpent = 0;
        let totalIncomeSoFar = 0;

        for (let m in data.months) {
            const month = data.months[m];

            const mSpent = (month.transactions || []).reduce((sum, t) => {
                return sum + (t.amount || 0);
            }, 0);

            yearlyTotalSpent += mSpent;
            totalIncomeSoFar += month.salary || 0;
        }
        const currentBalance = totalIncomeSoFar - yearlyTotalSpent;
        const savingsPercent = totalIncomeSoFar > 0 ? ((totalIncomeSoFar - yearlyTotalSpent) / totalIncomeSoFar * 100).toFixed(1) : 0;

        // 6. تحديث صناديق الملخص الكبيرة في الأسفل
        if(document.getElementById('total-bank-balance')) {
            document.getElementById('total-bank-balance').innerText = currentBalance.toLocaleString();
            document.getElementById('total-yearly-spent').innerText = yearlyTotalSpent.toLocaleString();
            document.getElementById('savings-rate').innerText = totalIncomeSoFar > 0 ? savingsPercent + '%' : 'N/A';
            const tip = document.getElementById('savings-tip');
            if (currentBalance < 0) tip.innerText = "Warning: Deficit detected.";
            else if (totalIncomeSoFar === 0 && yearlyTotalSpent === 0) tip.innerText = "No income or expenses recorded yet.";
            else if (savingsPercent > 20) tip.innerText = "Excellent saving!";
            else if (savingsPercent > 0) tip.innerText = "Good, try to hit 20%.";
            else tip.innerText = "Income and expenses are balanced.";
        }

        // 7. استدعاء سجل العمليات والرسوم البيانية
        this.renderTransactionsLog();
        this.updateCharts(monthData.salary, stats, year);
        document.dispatchEvent(new Event("los:finance-rendered"));
    },



    renderTransactionsLog: function() {
        const year = document.getElementById('fin-year').value;
        const month = document.getElementById('fin-month').value;
        const filter = document.getElementById('filter-category').value;
        const logBody = document.getElementById('transactions-log-body');
        
        const transactions = this.db.years[year].months[month].transactions || [];
        logBody.innerHTML = '';

        const filtered = filter === "All" ? transactions : transactions.filter(t => t.category === filter);

        // عرض العمليات من الأحدث للأقدم
        [...filtered].reverse().forEach((t, index) => {
            logBody.innerHTML += `
                <tr style="border-bottom: 1px solid #334155;">
                    <td style="padding: 8px;">${t.date}</td>
                    <td style="padding: 8px; font-weight: bold;">${t.name}</td>
                    <td style="padding: 8px;"><span style="color:var(--accent); font-size:11px;">${t.category}</span></td>
                    <td style="padding: 8px; color: #ef4444;">-${t.amount.toLocaleString()}</td>
                    <td style="padding: 8px;">
                        <button onclick="Finance.deleteTransaction(${t.id})" style="background:none; border:none; color:#ef4444; cursor:pointer;">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                    </td>
                </tr>
            `;
        });
    },

   updateCharts: function(salary, stats, year) {
        // 1. Check if Chart.js is loaded
        if (typeof Chart === 'undefined') {
            console.error("Chart.js not loaded!");
            return;
        }

        // 2. Monthly Doughnut Chart
        const mCanvas = document.getElementById('monthlyChart');
        if (mCanvas) {
            const mCtx = mCanvas.getContext('2d');
            if (window.mChart instanceof Chart) window.mChart.destroy();
            
            window.mChart = new Chart(mCtx, {
                type: 'doughnut',
                data: {
                    labels: Object.keys(stats),
                    datasets: [{
                        data: Object.values(stats),
                        backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#64748b'],
                        borderWidth: 0
                    }]
                },
                options: { 
                    cutout: '70%', 
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { 
                        legend: { position: 'bottom', labels: { color: '#94a3b8', font: { size: 10 } } } 
                    } 
                }
            });
        }

        // 3. Yearly Trend Chart
        const yCanvas = document.getElementById('yearlyChart');
        if (yCanvas) {
            const yCtx = yCanvas.getContext('2d');
            if (window.yChart instanceof Chart) window.yChart.destroy();
            
            const yearlyData = Array(12).fill(0).map((_, i) => {
                const mData = this.db.years[year]?.months[i];
                return mData ? (mData.transactions || []).reduce((sum, t) => sum + (t.amount || 0), 0) : 0;
            });

            document.getElementById('exp-category').selectedIndex = 0;

            window.yChart = new Chart(yCtx, {
                type: 'line',
                data: {
                    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
                    datasets: [{
                        label: 'Spent',
                        data: yearlyData,
                        borderColor: '#3b82f6',
                        backgroundColor: 'rgba(59, 130, 246, 0.1)',
                        fill: true,
                        tension: 0.3
                    }]
                },
                options: { 
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: { 
                        y: { beginAtZero: true, grid: { color: '#334155' }, ticks: { color: '#94a3b8' } },
                        x: { ticks: { color: '#94a3b8' } }
                    },
                    plugins: { legend: { display: false } }
                }
            });
        }
    }
,
    

    save: function() { 
        localStorage.setItem('os_finance_v3', JSON.stringify(this.db)); 
    }
};

const FinanceBudget = {
    key:null, last:null, dirty:false, fields:[], shortcutIndex:null,
    openWeightEditor(index){
        const dialog=document.getElementById('finance-weight-dialog'), input=this.fields[index];
        if(!dialog||!input||dialog.open)return;
        this.shortcutIndex=index;
        document.getElementById('finance-weight-notice').textContent='';
        document.getElementById('finance-popup-mount').append(document.getElementById('finance-budget-editor-content'));
        input.parentElement.dataset.selected='';
        dialog.showModal();
        document.getElementById('finance-popup-title').focus({preventScroll:true});
    },
    closeWeightEditor(saved){
        const dialog=document.getElementById('finance-weight-dialog');
        if(!dialog.open)return;
        const idx=this.shortcutIndex;this.shortcutIndex=null;
        if(idx!==null)delete this.fields[idx].parentElement.dataset.selected;
        dialog.close();
        document.getElementById('finance-budget-editor').append(document.getElementById('finance-budget-editor-content'));
        if(!saved){
            const year=document.getElementById('fin-year').value, month=document.getElementById('fin-month').value;
            const row=Finance.db.years[year]?.months?.[month]??{};this.dirty=false;this.fill(this.weights(row));this.status('');
        }
        document.querySelector(`[data-finance-weight="${idx}"]`)?.focus({preventScroll:true});
    },
    valid(value){return Array.isArray(value)&&value.length===Finance.categories.length&&value.every(n=>Number.isInteger(n)&&n>=0&&n<=10000)&&value.reduce((a,b)=>a+b,0)===10000;},
    defaults(){return Finance.categories.map(c=>c.percent*100);},
    weights(month){return this.valid(month.budgetShares)?month.budgetShares:this.defaults();},
    read(){return this.fields.map(f=>/^\d{1,3}(?:\.\d{1,2})?$/.test(f.value)&&Number(f.value)<=100?Math.round(Number(f.value)*100):null);},
    total(){const v=this.read(), ok=v.every(x=>x!==null), total=v.reduce((a,b)=>a+(b||0),0), el=document.getElementById('finance-budget-total');el.textContent=ok?`Total: ${total/100}% / 100%`:'Use numbers from 0 to 100, with up to two decimal places.';el.style.color=ok&&total===10000?'#6ee7b7':'#fcd34d';},
    status(text){document.getElementById('finance-budget-status').textContent=text;},
    init(){
        const grid=document.getElementById('finance-budget-fields');
        document.getElementById('finance-grid-body').addEventListener('click',e=>{
            const button=e.target.closest('[data-finance-weight]');
            if(button)this.openWeightEditor(Number(button.dataset.financeWeight));
        });
        const dialog=document.getElementById('finance-weight-dialog');
        document.getElementById('finance-popup-close').addEventListener('click',()=>this.closeWeightEditor(false));
        dialog.addEventListener('cancel',e=>{e.preventDefault();this.closeWeightEditor(false);});
        this.fields=Finance.categories.map((c,i)=>{
            const label=document.createElement('label'), field=document.createElement('input');
            label.style.cssText='display:grid;gap:4px;font-size:13px;min-width:0';label.textContent=`${c.name} (%)`;
            field.type='number';field.inputMode='decimal';field.min='0';field.max='100';field.step='0.01';field.required=true;field.id=`finance-budget-share-${i}`;
            field.style.cssText='min-height:42px;width:100%;color:white;background:#0f172a;border:1px solid #64748b;border-radius:5px;padding:7px';
            label.append(field);grid.append(label);field.addEventListener('input',()=>{this.dirty=true;this.status('');this.total();});return field;
        });
        document.getElementById('finance-budget-form').addEventListener('submit',e=>{e.preventDefault();this.save();});
        document.getElementById('finance-budget-defaults').addEventListener('click',()=>{this.fill(this.defaults());this.dirty=true;this.status('Defaults loaded. Save to apply them to this month.');});
    },
    fill(weights){this.fields.forEach((f,i)=>{f.value=String(weights[i]/100);});this.total();},
    paint(year,month,data,weights){
        const key=`${year}-${month}`, changed=key!==this.key;
        const monthName=document.getElementById('fin-month').selectedOptions[0]?.textContent;
        document.getElementById('finance-budget-month').textContent=`${monthName} ${year} · ${this.valid(data.budgetShares)?'Custom split':'Default split'}`;
        if(changed||!this.dirty){
            const dropped=changed&&this.key!==null&&this.dirty;
            if(changed)document.getElementById('finance-weight-notice').textContent='';
            this.key=key;this.last=JSON.stringify(data.budgetShares??null);this.dirty=false;this.fill(weights);
            if(changed)this.status(dropped?'Month changed. The previous month’s unsaved edits were not applied.':'');
        }
    },
    save(){
        const values=this.read();if(!this.valid(values)){this.status('Enter percentages from 0 to 100 that add up to exactly 100%.');return;}
        const year=document.getElementById('fin-year').value,month=document.getElementById('fin-month').value;
        if(this.key!==`${year}-${month}`||!/^\d{4}$/.test(year)||!/^(?:[0-9]|1[01])$/.test(month))return;
        try{
            const raw=localStorage.getItem('os_finance_v3');
            const latest=raw===null?{years:{}}:JSON.parse(raw);
            if(!latest?.years||Array.isArray(latest.years)||typeof latest.years!=='object')throw Error();
            latest.years[year]??={months:{}};
            const saved=latest.years[year].months[month]??={salary:0,transactions:[]};
            if(!Array.isArray(saved.transactions)||typeof saved.salary!=='number')throw Error();
            if(JSON.stringify(saved.budgetShares??null)!==this.last){this.dirty=false;Finance.db=latest;Finance.render();this.status('That month changed in another tab. Review its latest split and try again.');return;}
            saved.budgetShares=values;localStorage.setItem('os_finance_v3',JSON.stringify(latest));
            Finance.db=latest;this.dirty=false;
        }catch{this.status('Could not save this split here. Existing finances were not replaced.');return;}
        const idx=this.shortcutIndex;
        Finance.render();this.status('Saved for this month only.');
        if(idx!==null){
            this.closeWeightEditor(true);
            const notice=document.getElementById('finance-weight-notice');
            notice.textContent='Weights saved for '+document.getElementById('fin-month').selectedOptions[0].textContent+' '+year+' only.';
            notice.scrollIntoView({block:'nearest'});
            document.querySelector(`[data-finance-weight="${idx}"]`)?.focus({preventScroll:true});
        }
    }
};

//******************Finance XP********************************* */

const FinanceXP = {

    data: JSON.parse(localStorage.getItem("finance_xp")) || {
        xp: 0,
        level: 1,
        streak: 0,
        lastDate: null
    },

    addXP(amount, reason) {
        this.data.xp += amount;

        // Handle streak
        this.handleStreak();

        const needed = this.getNeeded();

        while (this.data.xp >= needed) {
            this.data.xp -= needed;
            this.data.level++;
            this.levelUp();
        }

        this.save();
        this.render();

        showXPToast(amount);
    },

    handleStreak() {
        const today = new Date().toDateString();

        if (this.data.lastDate !== today) {
            this.data.streak++;
            this.data.lastDate = today;
        }
    },

    getNeeded() {
        return 100 + (this.data.level * 60);
    },

    levelUp() {
        alert(`💰 Finance Level Up! Level ${this.data.level}`);
    },

    render() {
        const needed = this.getNeeded();
        const percent = (this.data.xp / needed) * 100;

        document.getElementById("finance-xp-bar").style.width = percent + "%";
        document.getElementById("finance-xp-text").innerText = `${this.data.xp} / ${needed} XP`;
        document.getElementById("finance-level").innerText = `Level ${this.data.level}`;
        document.getElementById("finance-streak").innerText = `🔥 Streak ${this.data.streak}`;
    },

    save() {
        localStorage.setItem("finance_xp", JSON.stringify(this.data));
    }
};

document.addEventListener("DOMContentLoaded", () => {
    FinanceXP.render();
});

// تشغيل عند التحميل
document.addEventListener('DOMContentLoaded', () => Finance.init());
