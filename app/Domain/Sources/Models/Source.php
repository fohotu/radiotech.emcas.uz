<?php
namespace App\Domain\Sources\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

use App\Domain\Terms\Models\Term;
use Illuminate\Database\Eloquent\Relations\HasManyThrough;

class Source extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'title',
        'source_type',
        'identifier',
        'publisher',
        'description',
        'url',
        'metadata',
    ];

    protected function casts(): array
    {
        return [
            'metadata' => 'array',
        ];
    }

    public function editions(): HasMany
    {
        return $this->hasMany(SourceEdition::class);
    }

    public function terms_1()
    {
        return Term::query()
            ->whereHas('sourceEdition', function ($query) {
                $query->where('source_id', $this->id);
            });
    }


    public function terms(): HasManyThrough
    {
        return $this->hasManyThrough(
            Term::class,
            SourceEdition::class,
            'source_id',
            'source_edition_id'
        );
    }


    public function definitions()
    {
        return $this->hasManyThrough(
            \App\Domain\Terms\Models\TermDefinition::class,
            SourceEdition::class,
            'source_id',
            'source_edition_id'
        );
    }

}
